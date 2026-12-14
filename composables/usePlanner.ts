import { RECIPES_BY_ID } from '~~/data/recipes';
import type { Slot } from '~/types/app';

export function usePlanner() {
  const plan = usePlanState();
  const { profile } = useProfile();
  const favorites = useFavoritesState();
  const toast = useToast();

  const planned = computed(() => plannedCount(plan.value));
  const hasPlan = computed(() => planned.value > 0);
  const totals = computed(() => weekTotals(plan.value));
  const isLocked = (day: number, slot: Slot) => plan.value.locks.includes(lockKey(day, slot));

  function generate() {
    const hadPlan = hasPlan.value;
    const locksBefore = plan.value.locks.length;
    plan.value = generatePlan({
      profile: profile.value,
      favorites: favorites.value,
      current: plan.value,
      seed: Math.floor(Math.random() * 1_000_000),
    });
    const released = locksBefore - plan.value.locks.length;
    toast.push(
      released > 0
        ? `Week reshuffled. ${released} locked ${released === 1 ? 'meal' : 'meals'} released: ${released === 1 ? 'it doesn’t' : 'they don’t'} fit your profile.`
        : hadPlan
          ? 'Week reshuffled. Locked meals kept.'
          : 'Your week is ready',
      released > 0 ? 'info' : 'success',
    );
  }

  function set(day: number, slot: Slot, id: string | null, portion?: number) {
    const key = lockKey(day, slot);
    const next = { ...plan.value, days: plan.value.days.map((d) => ({ ...d })) };
    next.portions = { ...next.portions };
    next.days[day]![slot] = id;
    if (id) {
      const recipe = RECIPES_BY_ID[id]!;
      next.portions[key] = portion ?? suggestPortion(recipe, slot, profile.value);
    } else {
      delete next.portions[key];
      next.locks = next.locks.filter((k) => k !== key);
    }
    plan.value = next;
  }

  /** Swap for a different recipe while keeping the meal's calories about the same. */
  function swap(day: number, slot: Slot) {
    const currentId = plan.value.days[day]![slot];
    const next = swapRecipe(plan.value, day, slot, profile.value, favorites.value);
    if (!next) {
      toast.push('No other recipe fits your profile for this slot', 'info');
      return;
    }
    const prev = currentId ? RECIPES_BY_ID[currentId] : undefined;
    const kcalBefore = prev ? prev.kcal * portionOf(plan.value, day, slot) : undefined;
    const recipe = RECIPES_BY_ID[next]!;
    set(day, slot, next, kcalBefore ? snapPortion(kcalBefore / recipe.kcal) : undefined);
  }

  function toggleLock(day: number, slot: Slot) {
    const key = lockKey(day, slot);
    plan.value = {
      ...plan.value,
      locks: isLocked(day, slot)
        ? plan.value.locks.filter((k) => k !== key)
        : [...plan.value.locks, key],
    };
  }

  function setPortion(day: number, slot: Slot, portion: number) {
    plan.value = {
      ...plan.value,
      portions: { ...plan.value.portions, [lockKey(day, slot)]: snapPortion(portion) },
    };
  }

  function clearAll() {
    plan.value = emptyPlan();
    toast.push('Plan cleared', 'info');
  }

  /** First day this week with an empty slot of the given type (for quick "add"). */
  function firstEmptyDay(slot: Slot) {
    const i = plan.value.days.findIndex((d) => !d[slot]);
    return i === -1 ? 0 : i;
  }

  return {
    plan,
    planned,
    hasPlan,
    totals,
    isLocked,
    generate,
    set,
    swap,
    toggleLock,
    setPortion,
    clearAll,
    firstEmptyDay,
  };
}
