import type { Profile, WeekPlan } from '~/types/app';
import type { GroceryState } from '~/composables/useAppState';

const PREFIX = 'mealpilot:v1:';

function read<T>(key: string): T | null {
  try {
    const raw = localStorage.getItem(PREFIX + key);
    return raw ? (JSON.parse(raw) as T) : null;
  } catch {
    return null;
  }
}

function write(key: string, value: unknown) {
  try {
    localStorage.setItem(PREFIX + key, JSON.stringify(value));
  } catch {
    // Storage full or blocked (private mode): the app keeps working in memory.
  }
}

const isPlan = (p: unknown): p is WeekPlan =>
  !!p &&
  typeof p === 'object' &&
  Array.isArray((p as WeekPlan).days) &&
  (p as WeekPlan).days.length === 7;

/**
 * Hydrates state from localStorage only *after* the first page has finished
 * hydrating (so server and client markup match), then mirrors every change
 * back to storage. `app:mounted` is too early: the layout and page are async
 * components that hydrate after it fires.
 */
export default defineNuxtPlugin((nuxtApp) => {
  const ready = useAppReady();
  const profile = useProfileState();
  const plan = usePlanState();
  const favorites = useFavoritesState();
  const groceries = useGroceryState();
  const history = useHistoryState();

  nuxtApp.hooks.hookOnce('app:suspense:resolve', () => {
    const storedProfile = read<Partial<Profile>>('profile');
    if (storedProfile) profile.value = { ...DEFAULT_PROFILE, ...storedProfile };

    const storedPlan = read<WeekPlan>('plan');
    if (isPlan(storedPlan)) plan.value = { ...emptyPlan(), ...storedPlan };

    const storedFavorites = read<string[]>('favorites');
    if (Array.isArray(storedFavorites)) favorites.value = storedFavorites;

    const storedGroceries = read<GroceryState>('groceries');
    if (storedGroceries) {
      groceries.value = {
        checked: storedGroceries.checked ?? {},
        extras: storedGroceries.extras ?? [],
      };
    }

    const storedHistory = read<unknown>('history');
    if (Array.isArray(storedHistory)) history.value = storedHistory.slice(0, 30);

    watch(profile, (v) => write('profile', v), { deep: true });
    watch(plan, (v) => write('plan', v), { deep: true });
    watch(favorites, (v) => write('favorites', v), { deep: true });
    watch(groceries, (v) => write('groceries', v), { deep: true });
    watch(history, (v) => write('history', v), { deep: true });

    ready.value = true;
  });
});
