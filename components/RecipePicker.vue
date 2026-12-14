<script setup lang="ts">
import { MEAL_LABELS, RECIPES, type Recipe } from '~~/data/recipes';
import type { Slot } from '~/types/app';

const props = defineProps<{ open: boolean; day: number; slot: Slot }>();
const emit = defineEmits<{ close: []; pick: [id: string] }>();

const { profile } = useProfile();
const { favorites } = useFavorites();

const query = ref('');
const showAll = ref(false);

watch(
  () => props.open,
  (o) => {
    if (o) {
      query.value = '';
      showAll.value = false;
    }
  },
);

const results = computed<Recipe[]>(() => {
  const q = query.value.trim().toLowerCase();
  return RECIPES.filter((r) => r.meal === props.slot)
    .filter((r) => showAll.value || recipeFits(r, profile.value))
    .filter((r) => !q || r.name.toLowerCase().includes(q) || r.tags.some((t) => t.includes(q)))
    .sort((a, b) => Number(favorites.value.includes(b.id)) - Number(favorites.value.includes(a.id)) || b.protein - a.protein);
});
</script>

<template>
  <BaseDialog :open="open" :label="`Choose a ${slot}`" size="md" @close="emit('close')">
    <header class="flex items-start justify-between gap-4 border-b border-line p-5">
      <div>
        <p class="eyebrow">{{ DAY_NAMES[day] }}</p>
        <h2 class="text-2xl">Choose a {{ MEAL_LABELS[slot].toLowerCase() }}</h2>
      </div>
      <button type="button" class="icon-btn" aria-label="Close" @click="emit('close')"><AppIcon name="x" /></button>
    </header>

    <div class="space-y-3 border-b border-line p-5">
      <div class="relative">
        <AppIcon name="search" class="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-ink-3" />
        <input v-model="query" type="search" class="field pl-9" placeholder="Search recipes or tags" aria-label="Search recipes" />
      </div>
      <label class="flex items-center gap-2 text-sm text-ink-2">
        <input v-model="showAll" type="checkbox" class="size-4 accent-moss" />
        Include recipes that don't fit my profile
      </label>
    </div>

    <ul class="space-y-2 overflow-y-auto p-5">
      <li v-for="r in results" :key="r.id">
        <button
          type="button"
          class="flex w-full items-center gap-3 rounded-2xl border border-line bg-white p-3 text-left transition hover:border-moss hover:shadow-card"
          @click="emit('pick', r.id)"
        >
          <RecipeTile :recipe="r" size="sm" />
          <span class="min-w-0 flex-1">
            <span class="block font-display text-base leading-snug">{{ r.name }}</span>
            <span class="mt-0.5 block text-xs text-ink-2">
              {{ r.kcal }} kcal · {{ r.protein }} g protein · {{ r.minutes }} min
            </span>
          </span>
          <AppIcon name="plus" class="text-moss" />
        </button>
      </li>
      <li v-if="!results.length" class="py-10 text-center text-sm text-ink-2">
        No recipes match. Try clearing the search or including recipes outside your profile.
      </li>
    </ul>
  </BaseDialog>
</template>
