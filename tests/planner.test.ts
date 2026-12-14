import { describe, expect, it } from 'vitest';
import { RECIPES_BY_ID } from '~~/data/recipes';
import { DEFAULT_PROFILE, estimateKcal, recipeFits } from '~/utils/profile';
import { SLOTS, dayTotals, emptyPlan, generatePlan, lockKey, plannedCount, portionOf, swapRecipe, mulberry32 } from '~/utils/planner';
import { buildGroceryList, formatQty, groupByAisle } from '~/utils/groceries';
import type { Profile } from '~/types/app';

const profile = (over: Partial<Profile> = {}): Profile => ({ ...DEFAULT_PROFILE, ...over });

describe('generatePlan', () => {
  it('fills all 28 slots for the default profile', () => {
    const plan = generatePlan({ profile: profile(), seed: 42 });
    expect(plan.days).toHaveLength(7);
    expect(plannedCount(plan)).toBe(28);
  });

  it('is deterministic for a given seed', () => {
    const a = generatePlan({ profile: profile(), seed: 7 });
    const b = generatePlan({ profile: profile(), seed: 7 });
    expect(a.days).toEqual(b.days);
  });

  it('lands every day within 6% of the calorie target across many seeds', () => {
    for (const kcal of [1400, 1800, 2000, 2400, 2800]) {
      for (let seed = 1; seed <= 25; seed++) {
        const plan = generatePlan({ profile: profile({ kcal }), seed });
        for (let d = 0; d < 7; d++) {
          const gap = Math.abs(dayTotals(plan, d).kcal - kcal) / kcal;
          expect(gap, `${kcal} kcal, seed ${seed}, day ${d}`).toBeLessThan(0.06);
        }
      }
    }
  });

  it('never plans recipes that violate diet, allergies or cook time', () => {
    const p = profile({ diet: 'vegan', avoid: ['nuts', 'soy', 'gluten'], maxMinutes: 30 });
    const plan = generatePlan({ profile: p, seed: 11 });
    for (const day of plan.days) {
      for (const slot of SLOTS) {
        const id = day[slot];
        if (!id) continue;
        expect(recipeFits(RECIPES_BY_ID[id]!, p), id).toBe(true);
      }
    }
  });

  it('preserves locked meals and their portions when regenerating', () => {
    const first = generatePlan({ profile: profile(), seed: 1 });
    const locked = first.days[2]!.dinner!;
    const portion = portionOf(first, 2, 'dinner');
    first.locks.push(lockKey(2, 'dinner'));
    const second = generatePlan({ profile: profile(), current: first, seed: 99 });
    expect(second.days[2]!.dinner).toBe(locked);
    expect(portionOf(second, 2, 'dinner')).toBe(portion);
    expect(second.locks).toContain(lockKey(2, 'dinner'));
  });

  it('releases locked meals that conflict with a new diet or allergy', () => {
    const first = generatePlan({ profile: profile(), seed: 1 });
    first.days[0]!.dinner = 'salmon-sheet-pan';
    first.locks = [lockKey(0, 'dinner')];
    const second = generatePlan({ profile: profile({ diet: 'vegan' }), current: first, seed: 2 });
    expect(second.days[0]!.dinner).not.toBe('salmon-sheet-pan');
    expect(second.locks).not.toContain(lockKey(0, 'dinner'));
    expect(RECIPES_BY_ID[second.days[0]!.dinner!]!.diet).toBe('vegan');
  });

  it('still fills every slot for a strict vegan, nut-free profile', () => {
    const p = profile({ diet: 'vegan', avoid: ['nuts'] });
    const plan = generatePlan({ profile: p, seed: 4 });
    expect(plannedCount(plan)).toBe(28);
  });

  it('avoids repeating a recipe in the same slot on adjacent days', () => {
    const plan = generatePlan({ profile: profile(), seed: 5 });
    for (let d = 1; d < 7; d++) {
      for (const slot of SLOTS) {
        const a = plan.days[d - 1]![slot];
        const b = plan.days[d]![slot];
        if (a && b) expect(a, `${slot} day ${d}`).not.toBe(b);
      }
    }
  });
});

describe('swapRecipe', () => {
  it('returns a different recipe than the current one', () => {
    const plan = generatePlan({ profile: profile(), seed: 2 });
    const current = plan.days[0]!.lunch;
    const next = swapRecipe(plan, 0, 'lunch', profile(), [], mulberry32(1));
    expect(next).not.toBeNull();
    expect(next).not.toBe(current);
  });
});

describe('estimateKcal', () => {
  it('adjusts for goal and clamps to a safe range', () => {
    const stats = { sex: 'female', age: 30, heightCm: 165, weightKg: 60, activity: 'light' } as const;
    const maintain = estimateKcal(stats, 'maintain');
    expect(estimateKcal(stats, 'lose')).toBeLessThan(maintain);
    expect(estimateKcal(stats, 'gain')).toBeGreaterThan(maintain);
    expect(estimateKcal({ ...stats, weightKg: 35, heightCm: 140, age: 80 }, 'lose')).toBeGreaterThanOrEqual(1200);
  });
});

describe('grocery list', () => {
  it('scales by household and merges shared ingredients', () => {
    const plan = emptyPlan();
    plan.days[0]!.breakfast = 'greek-yogurt-berry-bowl'; // 200 g yogurt
    plan.days[1]!.breakfast = 'greek-yogurt-berry-bowl';
    const list = buildGroceryList(plan, 2);
    const yogurt = list.find((i) => i.name === 'greek yogurt')!;
    expect(yogurt.qty).toBe(800); // 200 g × 2 days × 2 people
    expect(yogurt.usedIn).toEqual(['Greek yogurt berry bowl']);
  });

  it('formats quantities for shopping', () => {
    expect(formatQty(1200, 'g')).toBe('1.2 kg');
    expect(formatQty(437, 'g')).toBe('440 g');
    expect(formatQty(3.5, 'pc')).toBe('4');
    expect(formatQty(2.25, 'tbsp')).toBe('2.5 tbsp');
    expect(formatQty(1500, 'ml')).toBe('1.5 L');
  });

  it('scales ingredient quantities by the meal portion', () => {
    const plan = emptyPlan();
    plan.days[0]!.snack = 'apple-peanut-butter';
    plan.portions[lockKey(0, 'snack')] = 2;
    const list = buildGroceryList(plan, 1);
    expect(list.find((i) => i.name === 'apple')!.qty).toBe(2);
    expect(list.find((i) => i.name === 'peanut butter')!.qty).toBe(2);
  });

  it('groups by aisle in a stable order', () => {
    const plan = generatePlan({ profile: profile(), seed: 8 });
    const groups = groupByAisle(buildGroceryList(plan, 1));
    expect(groups[0]!.aisle).toBe('produce');
    expect(groups.every((g) => g.items.length > 0)).toBe(true);
  });
});
