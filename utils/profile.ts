import type { Recipe } from '~~/data/recipes';
import type { Goal, Profile } from '~/types/app';

export const DEFAULT_PROFILE: Profile = {
  goal: 'maintain',
  diet: 'omnivore',
  avoid: [],
  kcal: 2000,
  household: 1,
  maxMinutes: 45,
  onboarded: false,
};

export const KCAL_MIN = 1200;
export const KCAL_MAX = 3600;

const DIET_RANK = { vegan: 0, vegetarian: 1, pescatarian: 2, omnivore: 3 } as const;

/** A recipe fits when it is at least as strict as the profile's diet. */
export function dietAllows(profileDiet: Profile['diet'], recipeDiet: Recipe['diet']) {
  return DIET_RANK[recipeDiet] <= DIET_RANK[profileDiet];
}

/** Hard constraint: diet and allergies. Never overridden, not even by a lock. */
export function recipeSafe(recipe: Recipe, profile: Profile): boolean {
  if (!dietAllows(profile.diet, recipe.diet)) return false;
  return !recipe.allergens.some((a) => profile.avoid.includes(a));
}

/** Safe, and also within the user's cook-time preference. */
export function recipeFits(recipe: Recipe, profile: Profile): boolean {
  return recipeSafe(recipe, profile) && recipe.minutes <= profile.maxMinutes;
}

const ACTIVITY = {
  sedentary: 1.2,
  light: 1.375,
  moderate: 1.55,
  active: 1.725,
} as const;

export type ActivityLevel = keyof typeof ACTIVITY;

export interface BodyStats {
  sex: 'female' | 'male';
  age: number;
  heightCm: number;
  weightKg: number;
  activity: ActivityLevel;
}

/**
 * Mifflin–St Jeor estimate of daily energy needs, adjusted for the goal.
 * This is a rough planning aid, not medical advice.
 */
export function estimateKcal(stats: BodyStats, goal: Goal): number {
  const base =
    10 * stats.weightKg +
    6.25 * stats.heightCm -
    5 * stats.age +
    (stats.sex === 'male' ? 5 : -161);
  const tdee = base * ACTIVITY[stats.activity];
  const adjusted = goal === 'lose' ? tdee - 450 : goal === 'gain' ? tdee + 300 : tdee;
  return clampKcal(Math.round(adjusted / 10) * 10);
}

export function clampKcal(kcal: number) {
  return Math.min(KCAL_MAX, Math.max(KCAL_MIN, Math.round(kcal)));
}

const PROTEIN_SHARE: Record<Goal, number> = {
  lose: 0.3,
  maintain: 0.25,
  gain: 0.28,
};

export function proteinTarget(profile: Pick<Profile, 'kcal' | 'goal'>) {
  return Math.round((profile.kcal * PROTEIN_SHARE[profile.goal]) / 4);
}

export const GOAL_LABELS: Record<Goal, string> = {
  lose: 'Lose weight',
  maintain: 'Maintain',
  gain: 'Build muscle',
};
