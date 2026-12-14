<script setup lang="ts">
import { ALLERGEN_LABELS, DIET_LABELS, MEAL_LABELS, RECIPES_BY_ID } from '~~/data/recipes';
import type { Slot } from '~/types/app';

const { openId, close } = useRecipeDialog();
const { profile } = useProfile();
const planner = usePlanner();
const { isFavorite, toggle } = useFavorites();
const toast = useToast();

const recipe = computed(() => (openId.value ? RECIPES_BY_ID[openId.value] ?? null : null));
const day = ref(0);
const slot = ref<Slot>('lunch');

watch(recipe, (r) => {
  if (!r) return;
  slot.value = r.meal;
  day.value = planner.firstEmptyDay(r.meal);
});

const conflicts = computed(() =>
  recipe.value ? recipe.value.allergens.filter((a) => profile.value.avoid.includes(a)) : [],
);

const macros = computed(() => {
  const r = recipe.value;
  if (!r) return [];
  return [
    { label: 'Calories', value: `${r.kcal}`, unit: 'kcal' },
    { label: 'Protein', value: `${r.protein}`, unit: 'g' },
    { label: 'Carbs', value: `${r.carbs}`, unit: 'g' },
    { label: 'Fat', value: `${r.fat}`, unit: 'g' },
  ];
});

function addToPlan() {
  const r = recipe.value;
  if (!r) return;
  planner.set(day.value, slot.value, r.id);
  toast.push(`Added to ${DAY_NAMES[day.value]} ${slot.value}`);
  close();
}
</script>

<template>
  <BaseDialog :open="!!recipe" :label="recipe ? `${recipe.name} recipe` : 'Recipe'" size="lg" @close="close">
    <template v-if="recipe">
      <div class="relative overflow-y-auto">
        <RecipeTile :recipe="recipe" size="lg" class="rounded-none" />
        <button
          type="button"
          class="icon-btn absolute top-3 right-3 bg-white/90 backdrop-blur"
          aria-label="Close recipe"
          @click="close"
        >
          <AppIcon name="x" />
        </button>

        <div class="grid gap-8 p-6 sm:p-8 md:grid-cols-[1fr_17rem]">
          <div class="space-y-6">
            <header>
              <p class="eyebrow">{{ MEAL_LABELS[recipe.meal] }} · {{ recipe.cuisine }}</p>
              <div class="mt-1 flex items-start justify-between gap-4">
                <h2 class="text-3xl leading-tight">{{ recipe.name }}</h2>
                <button
                  type="button"
                  class="icon-btn mt-1 border border-line"
                  :class="isFavorite(recipe.id) ? 'text-tomato' : ''"
                  :aria-pressed="isFavorite(recipe.id)"
                  :aria-label="isFavorite(recipe.id) ? 'Remove from favorites' : 'Save to favorites'"
                  @click="toggle(recipe.id)"
                >
                  <AppIcon name="heart" :filled="isFavorite(recipe.id)" />
                </button>
              </div>
              <p class="mt-2 text-ink-2">{{ recipe.blurb }}</p>
              <div class="mt-3 flex flex-wrap gap-1.5">
                <span class="tag bg-moss-soft text-moss-dark">{{ DIET_LABELS[recipe.diet] }}</span>
                <span v-for="t in recipe.tags" :key="t" class="tag">{{ t }}</span>
              </div>
            </header>

            <div
              v-if="conflicts.length"
              class="flex items-start gap-2 rounded-xl bg-tomato-soft p-3 text-sm text-tomato"
              role="alert"
            >
              <AppIcon name="info" class="mt-0.5" />
              <span>
                Contains {{ conflicts.map((a) => ALLERGEN_LABELS[a].toLowerCase()).join(', ') }}, which you've
                marked to avoid.
              </span>
            </div>

            <dl class="grid grid-cols-4 gap-2 text-center">
              <div v-for="m in macros" :key="m.label" class="surface-soft px-2 py-3">
                <dt class="text-[0.6875rem] font-semibold tracking-wide text-ink-3 uppercase">{{ m.label }}</dt>
                <dd class="mt-0.5 font-display text-xl">
                  {{ m.value }}<span class="ml-0.5 font-sans text-xs text-ink-3">{{ m.unit }}</span>
                </dd>
              </div>
            </dl>

            <section>
              <h3 class="mb-3 text-lg">
                Ingredients
                <span class="ml-1 font-sans text-sm font-normal text-ink-3">
                  for {{ profile.household }} {{ profile.household === 1 ? 'serving' : 'servings' }}
                </span>
              </h3>
              <ul class="grid gap-x-6 gap-y-1.5 text-sm sm:grid-cols-2">
                <li
                  v-for="i in recipe.ingredients"
                  :key="i.name"
                  class="flex items-baseline justify-between gap-3 border-b border-dashed border-line pb-1.5"
                >
                  <span>{{ titleCase(i.name) }}</span>
                  <span class="text-ink-3 tabular-nums">{{ formatQty(i.qty * profile.household, INGREDIENT_UNITS[i.name]) }}</span>
                </li>
              </ul>
            </section>

            <section>
              <h3 class="mb-3 text-lg">Method</h3>
              <ol class="space-y-3 text-sm">
                <li v-for="(step, i) in recipe.steps" :key="i" class="flex gap-3">
                  <span class="grid size-6 shrink-0 place-items-center rounded-full bg-moss-soft text-xs font-bold text-moss-dark">
                    {{ i + 1 }}
                  </span>
                  <span class="pt-0.5 text-ink-2">{{ step }}</span>
                </li>
              </ol>
            </section>
          </div>

          <aside class="md:sticky md:top-0 md:self-start">
            <div class="surface-soft space-y-4 p-4">
              <h3 class="text-lg">Add to your week</h3>
              <div>
                <label class="label" for="rd-day">Day</label>
                <select id="rd-day" v-model.number="day" class="field">
                  <option v-for="(name, i) in DAY_NAMES" :key="name" :value="i">{{ name }}</option>
                </select>
              </div>
              <div>
                <label class="label" for="rd-slot">Meal</label>
                <select id="rd-slot" v-model="slot" class="field">
                  <option v-for="s in SLOTS" :key="s" :value="s">{{ MEAL_LABELS[s] }}</option>
                </select>
              </div>
              <button type="button" class="btn btn-primary w-full" @click="addToPlan">
                <AppIcon name="plus" /> Add to plan
              </button>
              <p class="text-xs text-ink-3">
                Portion is sized to your {{ profile.kcal.toLocaleString() }} kcal target. Adjust it in the planner.
              </p>
            </div>
            <p class="mt-3 flex items-center gap-1.5 text-xs text-ink-3">
              <AppIcon name="dollar" /> About ${{ recipe.cost.toFixed(2) }} per serving
            </p>
          </aside>
        </div>
      </div>
    </template>
  </BaseDialog>
</template>
