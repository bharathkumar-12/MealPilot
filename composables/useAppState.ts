import type { HistoryEntry, Profile, WeekPlan } from '~/types/app';

/**
 * All app state lives in `useState` so it is shared across pages and survives
 * client-side navigation. `plugins/persist.client.ts` mirrors it to
 * localStorage. Swap that plugin for API calls to add a real backend later;
 * nothing else needs to change.
 */

export interface GroceryState {
  /** Ticked ingredient keys. */
  checked: Record<string, boolean>;
  /** Items the user added by hand. */
  extras: { id: string; text: string; done: boolean }[];
}

export const useAppReady = () => useState<boolean>('mp:ready', () => false);
export const useProfileState = () => useState<Profile>('mp:profile', () => ({ ...DEFAULT_PROFILE }));
export const usePlanState = () => useState<WeekPlan>('mp:plan', () => emptyPlan());
export const useFavoritesState = () => useState<string[]>('mp:favorites', () => []);
export const useGroceryState = () =>
  useState<GroceryState>('mp:groceries', () => ({ checked: {}, extras: [] }));
export const useHistoryState = () => useState<HistoryEntry[]>('mp:history', () => []);
