import { RECIPES, RECIPES_BY_ID, type Recipe } from '~~/data/recipes';
import type { DayPlan, Profile, Slot, Totals, WeekPlan } from '~/types/app';
import { recipeFits, recipeSafe } from './profile';

export const SLOTS: Slot[] = ['breakfast', 'lunch', 'dinner', 'snack'];
export const DAY_NAMES = [
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
  'Sunday',
];

/** Share of the daily calorie target each slot should roughly provide. */
export const SLOT_SHARE: Record<Slot, number> = {
  breakfast: 0.25,
  lunch: 0.3,
  dinner: 0.33,
  snack: 0.12,
};

export const PORTION_MIN = 0.5;
export const PORTION_MAX = 2;
export const PORTION_STEP = 0.25;

export const lockKey = (day: number, slot: Slot) => `${day}:${slot}`;

export const emptyDay = (): DayPlan => ({
  breakfast: null,
  lunch: null,
  dinner: null,
  snack: null,
});

export const emptyPlan = (): WeekPlan => ({
  days: Array.from({ length: 7 }, emptyDay),
  locks: [],
  portions: {},
  seed: 1,
  generatedAt: null,
});

/** Small, fast, seedable PRNG so "regenerate" is reproducible in tests. */
export function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export const snapPortion = (p: number) =>
  Math.min(PORTION_MAX, Math.max(PORTION_MIN, Math.round(p / PORTION_STEP) * PORTION_STEP));

export const portionOf = (plan: WeekPlan, day: number, slot: Slot) =>
  plan.portions[lockKey(day, slot)] ?? 1;

/** Serving size that brings a recipe close to its share of the daily target. */
export function suggestPortion(recipe: Recipe, slot: Slot, profile: Profile) {
  return snapPortion((profile.kcal * SLOT_SHARE[slot]) / recipe.kcal);
}

export function recipesFor(profile: Profile, slot: Slot): Recipe[] {
  return RECIPES.filter((r) => r.meal === slot && recipeFits(r, profile));
}

function countUsage(plan: WeekPlan): Record<string, number> {
  const used: Record<string, number> = {};
  for (const day of plan.days) {
    for (const slot of SLOTS) {
      const id = day[slot];
      if (id) used[id] = (used[id] ?? 0) + 1;
    }
  }
  return used;
}

/**
 * Higher is better. Recipes are compared on how closely they could hit the
 * slot's calorie share once portioned, protein density, variety and favourites.
 */
function score(
  recipe: Recipe,
  slot: Slot,
  profile: Profile,
  favorites: string[],
  used: Record<string, number>,
): number {
  const target = profile.kcal * SLOT_SHARE[slot];
  const portion = snapPortion(target / recipe.kcal);
  const kcalMiss = Math.abs(recipe.kcal * portion - target) / target;
  // Prefer recipes that need little scaling to fit.
  const scalePenalty = Math.abs(1 - portion) * 0.5;
  const proteinDensity = (recipe.protein * 4) / recipe.kcal;
  const proteinWeight = profile.goal === 'maintain' ? 1.5 : 3;
  return (
    -kcalMiss * 3 -
    scalePenalty +
    proteinDensity * proteinWeight -
    (used[recipe.id] ?? 0) * 1.6 +
    (favorites.includes(recipe.id) ? 0.8 : 0)
  );
}

/** Choose a recipe for one slot, weighted-random among the best few. */
export function pickRecipe(
  plan: WeekPlan,
  slot: Slot,
  profile: Profile,
  favorites: string[],
  rand: () => number,
  exclude: string[] = [],
): string | null {
  const used = countUsage(plan);
  const ranked = recipesFor(profile, slot)
    .filter((r) => !exclude.includes(r.id))
    .map((r) => ({ id: r.id, s: score(r, slot, profile, favorites, used) }))
    .sort((a, b) => b.s - a.s)
    .slice(0, 3);
  if (!ranked.length) return null;
  return ranked[Math.floor(rand() * ranked.length)]!.id;
}

const ZERO: Totals = { kcal: 0, protein: 0, carbs: 0, fat: 0, cost: 0, minutes: 0 };

/** Totals for one day, with each meal scaled by its portion. */
export function dayTotals(plan: WeekPlan, dayIndex: number): Totals {
  const totals = { ...ZERO };
  const day = plan.days[dayIndex];
  if (!day) return totals;
  for (const slot of SLOTS) {
    const id = day[slot];
    const recipe = id ? RECIPES_BY_ID[id] : undefined;
    if (!recipe) continue;
    const p = portionOf(plan, dayIndex, slot);
    totals.kcal += recipe.kcal * p;
    totals.protein += recipe.protein * p;
    totals.carbs += recipe.carbs * p;
    totals.fat += recipe.fat * p;
    totals.cost += recipe.cost * p;
    totals.minutes += recipe.minutes;
  }
  return totals;
}

export function weekTotals(plan: WeekPlan): Totals {
  const sum = { ...ZERO };
  for (let d = 0; d < plan.days.length; d++) {
    const t = dayTotals(plan, d);
    sum.kcal += t.kcal;
    sum.protein += t.protein;
    sum.carbs += t.carbs;
    sum.fat += t.fat;
    sum.cost += t.cost;
    sum.minutes += t.minutes;
  }
  return sum;
}

export function plannedCount(plan: WeekPlan) {
  return plan.days.reduce((n, day) => n + SLOTS.filter((s) => day[s] !== null).length, 0);
}

/**
 * Scale the unlocked meals of one day by a shared factor so the day lands on
 * the calorie target. Portions snap to quarter servings so they stay cookable.
 */
function fitPortions(plan: WeekPlan, dayIndex: number, profile: Profile) {
  const day = plan.days[dayIndex]!;
  let locked = 0;
  let free = 0;
  for (const slot of SLOTS) {
    const recipe = day[slot] ? RECIPES_BY_ID[day[slot]!] : undefined;
    if (!recipe) continue;
    if (plan.locks.includes(lockKey(dayIndex, slot))) {
      locked += recipe.kcal * portionOf(plan, dayIndex, slot);
    } else {
      free += recipe.kcal;
    }
  }
  if (free === 0) return;
  const factor = snapPortion((profile.kcal - locked) / free);
  const adjustable: Slot[] = [];
  for (const slot of SLOTS) {
    if (!day[slot] || plan.locks.includes(lockKey(dayIndex, slot))) continue;
    plan.portions[lockKey(dayIndex, slot)] = factor;
    adjustable.push(slot);
  }

  // Uniform rounding can leave a day ~10% off. Nudge single meals by one
  // quarter-serving while that gets the total closer to the target.
  for (let i = 0; i < 8; i++) {
    const total = dayTotals(plan, dayIndex).kcal;
    const gap = Math.abs(total - profile.kcal);
    let best: { key: string; portion: number; gap: number } | null = null;
    for (const slot of adjustable) {
      const key = lockKey(dayIndex, slot);
      const kcal = RECIPES_BY_ID[day[slot]!]!.kcal;
      const current = plan.portions[key]!;
      for (const step of [-PORTION_STEP, PORTION_STEP]) {
        const next = current + step;
        if (next < PORTION_MIN || next > PORTION_MAX) continue;
        const nextGap = Math.abs(total + kcal * step - profile.kcal);
        if (nextGap < gap - 1 && (!best || nextGap < best.gap)) best = { key, portion: next, gap: nextGap };
      }
    }
    if (!best) break;
    plan.portions[best.key] = best.portion;
  }
}

/**
 * Fit portions for a day. If even maximum portions can't reach the target
 * (typical for high-calorie goals), upgrade the smallest meal to a bigger
 * recipe and try again.
 */
function portionDay(plan: WeekPlan, dayIndex: number, profile: Profile) {
  fitPortions(plan, dayIndex, profile);
  const day = plan.days[dayIndex]!;
  for (let attempt = 0; attempt < 3; attempt++) {
    if (dayTotals(plan, dayIndex).kcal >= profile.kcal * 0.97) return;

    const upgradable = SLOTS.filter((s) => day[s] && !plan.locks.includes(lockKey(dayIndex, s))).sort(
      (a, b) => RECIPES_BY_ID[day[a]!]!.kcal - RECIPES_BY_ID[day[b]!]!.kcal,
    );
    let upgraded = false;
    for (const slot of upgradable) {
      const current = RECIPES_BY_ID[day[slot]!]!;
      const adjacent = [plan.days[dayIndex - 1]?.[slot], plan.days[dayIndex + 1]?.[slot]];
      const bigger = recipesFor(profile, slot)
        .filter((r) => r.kcal > current.kcal * 1.15 && !adjacent.includes(r.id))
        .sort((a, b) => b.kcal - a.kcal)[0];
      if (bigger) {
        day[slot] = bigger.id;
        upgraded = true;
        break;
      }
    }
    if (!upgraded) return;
    fitPortions(plan, dayIndex, profile);
  }
}

export interface GenerateOptions {
  profile: Profile;
  favorites?: string[];
  /** Existing plan; locked slots (and their portions) are preserved. */
  current?: WeekPlan;
  seed?: number;
}

export function generatePlan({
  profile,
  favorites = [],
  current,
  seed = Date.now() % 100000,
}: GenerateOptions): WeekPlan {
  const rand = mulberry32(seed);
  const plan: WeekPlan = { ...emptyPlan(), seed, generatedAt: Date.now() };

  // Keep locked meals, but release any that now break the user's diet or
  // allergies (e.g. they locked a fish dinner, then switched to vegan).
  for (const key of current?.locks ?? []) {
    const [dayPart, slotPart] = key.split(':');
    const d = Number(dayPart);
    const slot = slotPart as Slot;
    const id = current?.days[d]?.[slot];
    const recipe = id ? RECIPES_BY_ID[id] : undefined;
    if (!recipe || !recipeSafe(recipe, profile)) continue;
    plan.days[d]![slot] = id!;
    plan.locks.push(key);
    plan.portions[key] = current!.portions[key] ?? 1;
  }

  for (let d = 0; d < 7; d++) {
    for (const slot of SLOTS) {
      if (plan.locks.includes(lockKey(d, slot))) continue;
      // Never serve the same recipe in the same slot on adjacent days.
      const neighbours = [plan.days[d - 1]?.[slot], plan.days[d + 1]?.[slot]].filter(
        (id): id is string => !!id,
      );
      // If a strict profile leaves only one option, repeating it beats a gap.
      plan.days[d]![slot] =
        pickRecipe(plan, slot, profile, favorites, rand, neighbours) ??
        pickRecipe(plan, slot, profile, favorites, rand);
    }
    portionDay(plan, d, profile);
  }
  return plan;
}

/** Suggest a different recipe for one slot (never the current or an adjacent-day one). */
export function swapRecipe(
  plan: WeekPlan,
  dayIndex: number,
  slot: Slot,
  profile: Profile,
  favorites: string[],
  rand: () => number = Math.random,
): string | null {
  const exclude = [
    plan.days[dayIndex]?.[slot],
    plan.days[dayIndex - 1]?.[slot],
    plan.days[dayIndex + 1]?.[slot],
  ].filter((id): id is string => !!id);
  return (
    pickRecipe(plan, slot, profile, favorites, rand, exclude) ??
    pickRecipe(plan, slot, profile, favorites, rand, plan.days[dayIndex]?.[slot] ? [plan.days[dayIndex]![slot]!] : [])
  );
}
