<script setup lang="ts">
import { MEAL_LABELS, RECIPES_BY_ID } from '~~/data/recipes';
import type { Slot } from '~/types/app';

const props = defineProps<{ day: number; isToday?: boolean }>();
const emit = defineEmits<{ pick: [slot: Slot] }>();

const planner = usePlanner();
const { profile, proteinGoal } = useProfile();
const { open } = useRecipeDialog();

const totals = computed(() => dayTotals(planner.plan.value, props.day));
const dayName = computed(() => DAY_NAMES[props.day]!);
const kcalRatio = computed(() => totals.value.kcal / profile.value.kcal);

const slots = computed(() =>
  SLOTS.map((slot) => {
    const id = planner.plan.value.days[props.day]![slot];
    const recipe = id ? RECIPES_BY_ID[id] : undefined;
    const portion = portionOf(planner.plan.value, props.day, slot);
    return { slot, recipe, portion, locked: planner.isLocked(props.day, slot) };
  }),
);

const FRACTIONS: Record<number, string> = { 0.25: '¼', 0.5: '½', 0.75: '¾' };
/** 1.25 → "1¼×", 0.75 → "¾×" */
function fmtPortion(p: number) {
  const whole = Math.floor(p);
  const frac = FRACTIONS[Math.round((p - whole) * 100) / 100] ?? '';
  return `${whole || ''}${frac}×`;
}
</script>

<template>
  <section
    class="surface flex h-full flex-col gap-3 p-3 sm:p-4"
    :class="isToday ? 'ring-2 ring-moss/40' : ''"
    :aria-label="`${dayName} plan`"
  >
    <header>
      <div class="flex items-baseline justify-between gap-2">
        <h2 class="text-xl leading-none">{{ dayName }}</h2>
        <span v-if="isToday" class="rounded-full bg-moss px-2 py-0.5 text-[0.625rem] font-bold tracking-wide text-white uppercase">Today</span>
      </div>
      <div class="mt-2.5 flex items-baseline justify-between text-xs">
        <span class="font-semibold text-ink tabular-nums">{{ Math.round(totals.kcal).toLocaleString() }} <span class="font-normal text-ink-3">kcal</span></span>
        <span class="text-ink-3 tabular-nums">of {{ profile.kcal.toLocaleString() }}</span>
      </div>
      <div
        class="mt-1.5 h-1.5 overflow-hidden rounded-full bg-paper-3/70"
        role="img"
        :aria-label="`${dayName}: ${Math.round(totals.kcal)} of ${profile.kcal} calories`"
      >
        <div
          class="h-full rounded-full transition-all duration-500"
          :class="kcalRatio > 1.1 ? 'bg-tomato' : 'bg-moss'"
          :style="{ width: Math.min(100, kcalRatio * 100) + '%' }"
        />
      </div>
    </header>

    <ul class="grid flex-1 content-start gap-2 sm:grid-cols-2 xl:grid-cols-1">
      <li v-for="s in slots" :key="s.slot">
        <p class="mb-1 text-[0.6875rem] font-semibold tracking-wide text-ink-3 uppercase">{{ MEAL_LABELS[s.slot] }}</p>

        <div
          v-if="s.recipe"
          class="rounded-xl border bg-paper p-2.5 transition"
          :class="s.locked ? 'border-moss/50 bg-moss-soft/40' : 'border-line hover:border-ink-3/40'"
        >
          <div class="flex items-start gap-2">
            <span class="mt-0.5 text-xl leading-none" aria-hidden="true">{{ s.recipe.emoji }}</span>
            <div class="min-w-0 flex-1">
              <button
                type="button"
                class="line-clamp-3 text-left text-[0.8125rem] leading-snug font-semibold hover:underline"
                @click="open(s.recipe.id)"
              >
                {{ s.recipe.name }}
              </button>
              <p class="mt-1 flex items-center gap-1.5 text-xs text-ink-2 tabular-nums">
                {{ Math.round(s.recipe.kcal * s.portion) }} kcal
                <span v-if="s.portion !== 1" class="rounded bg-butter-soft px-1 font-semibold text-ink" :title="`${s.portion}× the listed serving`">{{ fmtPortion(s.portion) }}</span>
              </p>
            </div>
          </div>

          <div class="mt-2 flex items-center justify-between gap-1">
            <div class="flex">
              <button type="button" class="icon-btn size-8 xl:size-6" :aria-label="`Swap ${s.recipe.name}`" title="Swap for something else" @click="planner.swap(day, s.slot)">
                <AppIcon name="refresh" class="size-4" />
              </button>
              <button
                type="button"
                class="icon-btn size-8 xl:size-6"
                :class="s.locked ? 'text-moss' : ''"
                :aria-pressed="s.locked"
                :aria-label="s.locked ? `Unlock ${s.recipe.name}` : `Lock ${s.recipe.name}`"
                :title="s.locked ? 'Locked: kept when you reshuffle' : 'Lock to keep when reshuffling'"
                @click="planner.toggleLock(day, s.slot)"
              >
                <AppIcon :name="s.locked ? 'lock' : 'unlock'" class="size-4" />
              </button>
              <button type="button" class="icon-btn size-8 xl:size-6" :aria-label="`Remove ${s.recipe.name}`" title="Remove" @click="planner.set(day, s.slot, null)">
                <AppIcon name="x" class="size-4" />
              </button>
            </div>
            <div class="flex items-center rounded-full border border-line bg-white" role="group" :aria-label="`Portion size for ${s.recipe.name}`">
              <button type="button" class="icon-btn size-8 xl:size-6" aria-label="Smaller portion" :disabled="s.portion <= PORTION_MIN" @click="planner.setPortion(day, s.slot, s.portion - PORTION_STEP)">
                <AppIcon name="minus" class="size-3.5" />
              </button>
              <button type="button" class="icon-btn size-8 xl:size-6" aria-label="Larger portion" :disabled="s.portion >= PORTION_MAX" @click="planner.setPortion(day, s.slot, s.portion + PORTION_STEP)">
                <AppIcon name="plus" class="size-3.5" />
              </button>
            </div>
          </div>
        </div>

        <button
          v-else
          type="button"
          class="flex w-full items-center justify-center gap-1.5 rounded-xl border border-dashed border-ink-3/40 py-4 text-xs font-semibold text-ink-2 transition hover:border-moss hover:bg-moss-soft/40 hover:text-moss"
          @click="emit('pick', s.slot)"
        >
          <AppIcon name="plus" class="size-4" /> Add {{ s.slot }}
        </button>
      </li>
    </ul>

    <footer class="border-t border-dashed border-line pt-2.5 text-xs text-ink-2">
      <div class="flex items-center justify-between">
        <span>Protein</span>
        <span class="font-semibold tabular-nums" :class="totals.protein >= proteinGoal * 0.9 ? 'text-moss' : ''">
          {{ Math.round(totals.protein) }} / {{ proteinGoal }} g
        </span>
      </div>
      <div class="mt-1.5 h-1.5 overflow-hidden rounded-full bg-paper-3/70" aria-hidden="true">
        <div class="h-full rounded-full bg-moss transition-all duration-500" :style="{ width: Math.min(100, (totals.protein / proteinGoal) * 100) + '%' }" />
      </div>
    </footer>
  </section>
</template>
