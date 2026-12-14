<script setup lang="ts">
import type { Slot } from '~/types/app';
import { DIET_LABELS } from '~~/data/recipes';

useSeoMeta({
  title: 'Weekly planner',
  description: 'Generate a balanced week of meals around your calorie target, then swap, lock and portion every meal.',
});

const planner = usePlanner();
const { profile, openDialog } = useProfile();
const ready = useAppReady();

const todayIndex = ref(-1);
const selectedDay = ref(0);
onMounted(() => {
  todayIndex.value = (new Date().getDay() + 6) % 7;
  selectedDay.value = todayIndex.value;
});

const picker = reactive<{ open: boolean; day: number; slot: Slot }>({ open: false, day: 0, slot: 'breakfast' });

function openPicker(day: number, slot: Slot) {
  Object.assign(picker, { open: true, day, slot });
}
function onPick(id: string) {
  planner.set(picker.day, picker.slot, id);
  picker.open = false;
}

const days = Array.from({ length: 7 }, (_, i) => i);
const planned = computed(() => planner.planned.value);
const perDay = computed(() => Math.max(1, planner.plan.value.days.filter((_, i) => dayTotals(planner.plan.value, i).kcal > 0).length));

const stats = computed(() => {
  const t = planner.totals.value;
  return [
    { label: 'Avg. calories / day', value: Math.round(t.kcal / perDay.value).toLocaleString(), hint: `target ${profile.value.kcal.toLocaleString()}`, icon: 'flame' as const },
    { label: 'Avg. protein / day', value: `${Math.round(t.protein / perDay.value)} g`, hint: `target ${proteinTarget(profile.value)} g`, icon: 'dumbbell' as const },
    { label: 'Estimated groceries', value: `$${Math.round(t.cost * profile.value.household)}`, hint: `for ${profile.value.household} ${profile.value.household === 1 ? 'person' : 'people'}`, icon: 'dollar' as const },
    { label: 'Cooking time', value: `${(t.minutes / 60).toFixed(1)} h`, hint: 'across the week', icon: 'clock' as const },
  ];
});

const summary = computed(() => {
  const p = profile.value;
  const bits = [`${p.kcal.toLocaleString()} kcal`, p.diet === 'omnivore' ? 'No diet limits' : DIET_LABELS[p.diet], `≤ ${p.maxMinutes} min`];
  if (p.avoid.length) bits.push(`no ${p.avoid.join(', ')}`);
  return bits.join(' · ');
});
</script>

<template>
  <div class="mx-auto w-full max-w-[100rem] px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
    <header class="flex flex-wrap items-end justify-between gap-4">
      <div>
        <p class="eyebrow">Weekly planner</p>
        <h1 class="mt-1 text-4xl sm:text-5xl">Your week</h1>
        <p class="mt-2 flex flex-wrap items-center gap-x-2 text-sm text-ink-2">
          <span>{{ ready ? summary : '…' }}</span>
          <button type="button" class="font-semibold text-moss underline-offset-4 hover:underline" @click="openDialog">Edit profile</button>
        </p>
      </div>

      <div v-if="ready && planner.hasPlan.value" class="flex flex-wrap items-center gap-2">
        <button type="button" class="btn btn-ghost btn-sm" @click="planner.clearAll()"><AppIcon name="trash" /> Clear</button>
        <NuxtLink to="/groceries" class="btn btn-secondary"><AppIcon name="cart" /> Shopping list</NuxtLink>
        <button type="button" class="btn btn-primary" @click="planner.generate()"><AppIcon name="refresh" /> Reshuffle week</button>
      </div>
    </header>

    <!-- Loading (before localStorage hydrates) -->
    <div v-if="!ready" class="mt-8 grid gap-3 xl:grid-cols-7" aria-busy="true" aria-label="Loading your plan">
      <div v-for="i in 7" :key="i" class="skeleton h-96 !rounded-2xl max-xl:last:hidden max-xl:[&:nth-child(n+3)]:hidden" />
    </div>

    <!-- Empty state -->
    <div v-else-if="!planner.hasPlan.value" class="surface mt-8 grid items-center gap-8 overflow-hidden p-6 sm:p-10 lg:grid-cols-[1.1fr_1fr]">
      <div>
        <p class="eyebrow">Start here</p>
        <h2 class="mt-2 text-3xl sm:text-4xl">A balanced week, in one click.</h2>
        <p class="mt-3 max-w-prose text-ink-2">
          MealPilot picks breakfast, lunch, dinner and a snack for all seven days, sizes the portions to hit
          {{ profile.kcal.toLocaleString() }} kcal, and avoids repeats. Swap anything you don't fancy, or lock the meals you love.
        </p>
        <div class="mt-6 flex flex-wrap gap-3">
          <button type="button" class="btn btn-primary h-12 px-6 text-base" @click="planner.generate()"><AppIcon name="sparkles" /> Generate my week</button>
          <button type="button" class="btn btn-secondary h-12 px-6 text-base" @click="openDialog"><AppIcon name="sliders" /> Personalize first</button>
        </div>
      </div>
      <ol class="grid gap-3 text-sm" aria-label="How planning works">
        <li v-for="(s, i) in ['Set your goal, diet and allergies', 'We balance each day around your calories and protein', 'Swap, lock or resize meals until it feels right', 'Get one shopping list, sorted by aisle']" :key="s" class="flex items-center gap-3 rounded-2xl bg-paper-2 p-4">
          <span class="grid size-8 shrink-0 place-items-center rounded-full bg-moss font-display text-sm font-semibold text-white">{{ i + 1 }}</span>
          <span class="text-ink-2">{{ s }}</span>
        </li>
      </ol>
    </div>

    <!-- Plan -->
    <template v-else>
      <dl class="mt-8 grid grid-cols-2 gap-3 lg:grid-cols-4">
        <div v-for="s in stats" :key="s.label" class="surface-soft p-3 sm:p-4">
          <dt class="flex items-center gap-1.5 text-xs font-semibold tracking-wide text-ink-2 uppercase"><AppIcon :name="s.icon" /> {{ s.label }}</dt>
          <dd class="mt-1 font-display text-2xl tabular-nums sm:text-3xl">{{ s.value }}</dd>
          <dd class="text-xs text-ink-3">{{ s.hint }}</dd>
        </div>
      </dl>

      <!-- Day tabs (below xl) -->
      <div class="mt-8 flex gap-1.5 overflow-x-auto pb-1 xl:hidden" role="tablist" aria-label="Day of the week">
        <button
          v-for="d in days"
          :key="d"
          type="button"
          role="tab"
          class="chip shrink-0 px-4"
          :aria-selected="selectedDay === d"
          @click="selectedDay = d"
        >
          {{ DAY_NAMES[d]!.slice(0, 3) }}
          <span v-if="d === todayIndex" class="size-1.5 rounded-full bg-butter" aria-label="today" />
        </button>
      </div>

      <div class="mt-4 grid gap-3 xl:mt-8 xl:grid-cols-7">
        <div
          v-for="d in days"
          :key="`${planner.plan.value.seed}-${d}`"
          class="rise"
          :class="d === selectedDay ? '' : 'max-xl:hidden'"
          :style="{ animationDelay: `${d * 45}ms` }"
        >
          <PlannerDay :day="d" :is-today="d === todayIndex" @pick="(slot) => openPicker(d, slot)" />
        </div>
      </div>

      <p class="mt-6 text-center text-xs text-ink-3">
        {{ planned }} of 28 meals planned · Locked meals stay put when you reshuffle · Portions snap to quarter servings
      </p>
    </template>

    <RecipePicker :open="picker.open" :day="picker.day" :slot="picker.slot" @close="picker.open = false" @pick="onPick" />
  </div>
</template>
