import type { Allergen, Diet, MealType } from '~~/data/recipes';

export type Goal = 'lose' | 'maintain' | 'gain';

export interface Profile {
  goal: Goal;
  diet: Diet;
  avoid: Allergen[];
  /** Daily calorie target. */
  kcal: number;
  /** People each recipe is cooked for (scales the grocery list). */
  household: number;
  /** Longest acceptable cooking time per meal. */
  maxMinutes: number;
  onboarded: boolean;
}

export type Slot = MealType;

export type DayPlan = Record<Slot, string | null>;

export interface WeekPlan {
  /** Monday → Sunday. */
  days: DayPlan[];
  /** Locked slots, formatted `${dayIndex}:${slot}`. */
  locks: string[];
  /** Serving multiplier per slot (`${dayIndex}:${slot}`); missing means 1. */
  portions: Record<string, number>;
  seed: number;
  generatedAt: number | null;
}

export interface Totals {
  kcal: number;
  protein: number;
  carbs: number;
  fat: number;
  cost: number;
  minutes: number;
}

export interface Insight {
  label: string;
  value: string;
  trend: 'up' | 'down' | 'neutral';
}

export interface AIAction {
  type: 'generate_week' | 'open_groceries';
  label: string;
}

export interface AIResponse {
  type: 'recommendations' | 'week_plan' | 'explainer' | 'conversation';
  title: string;
  summary: string;
  /** IDs from the recipe catalog. The UI renders full cards from these. */
  recipeIds?: string[];
  insights?: Insight[];
  explanation?: string;
  followUp?: string[];
  action?: AIAction;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  response?: AIResponse;
  source?: 'openai' | 'offline';
  timestamp: number;
}

export interface HistoryEntry {
  id: string;
  query: string;
  title: string;
  timestamp: number;
}

export interface GroceryItem {
  key: string;
  name: string;
  qty: number;
  unit: 'g' | 'ml' | 'pc' | 'tbsp' | 'tsp';
  aisle: 'produce' | 'protein' | 'dairy' | 'grains' | 'pantry' | 'staples';
  /** Recipe names that use this ingredient. */
  usedIn: string[];
}
