<script setup lang="ts">
import { MEAL_LABELS, RECIPES, type MealType, type Recipe } from '~~/data/recipes';

useSeoMeta({
  title: 'Recipes',
  description: `Browse ${RECIPES.length} recipes with full macros, ingredients and steps. Filter by meal, tag, time and your own dietary profile.`,
});

const { profile } = useProfile();
const { favorites } = useFavorites();
const ready = useAppReady();

type MealFilter = MealType | 'all';
type SortKey = 'protein' | 'kcal' | 'time' | 'cost';

const meal = ref<MealFilter>('all');
const query = ref('');
const sort = ref<SortKey>('protein');
const fitsProfile = ref(true);
const onlyFavorites = ref(false);
const activeTags = ref<string[]>([]);

const meals: { value: MealFilter; label: string }[] = [
  { value: 'all', label: 'All' },
  ...(Object.keys(MEAL_LABELS) as MealType[]).map((value) => ({ value, label: MEAL_LABELS[value] })),
];
const quickTags = ['high-protein', 'quick', 'budget', 'meal-prep', 'plant-based', 'no-cook'];

const sorters: Record<SortKey, (a: Recipe, b: Recipe) => number> = {
  protein: (a, b) => b.protein / b.kcal - a.protein / a.kcal,
  kcal: (a, b) => a.kcal - b.kcal,
  time: (a, b) => a.minutes - b.minutes,
  cost: (a, b) => a.cost - b.cost,
};

const results = computed(() => {
  const q = query.value.trim().toLowerCase();
  return RECIPES.filter((r) => meal.value === 'all' || r.meal === meal.value)
    .filter((r) => !fitsProfile.value || !ready.value || recipeFits(r, profile.value))
    .filter((r) => !onlyFavorites.value || favorites.value.includes(r.id))
    .filter((r) => activeTags.value.every((t) => r.tags.includes(t)))
    .filter(
      (r) =>
        !q ||
        r.name.toLowerCase().includes(q) ||
        r.cuisine.toLowerCase().includes(q) ||
        r.ingredients.some((i) => i.name.includes(q)),
    )
    .sort(sorters[sort.value]);
});

const hasFilters = computed(
  () => meal.value !== 'all' || !!query.value || onlyFavorites.value || activeTags.value.length > 0 || !fitsProfile.value,
);

function toggleTag(t: string) {
  activeTags.value = activeTags.value.includes(t) ? activeTags.value.filter((x) => x !== t) : [...activeTags.value, t];
}
function reset() {
  meal.value = 'all';
  query.value = '';
  onlyFavorites.value = false;
  activeTags.value = [];
  fitsProfile.value = true;
}
</script>

<template>
  <div class="container-page py-8 sm:py-10">
    <header class="max-w-2xl">
      <p class="eyebrow">Recipe library</p>
      <h1 class="mt-1 text-4xl sm:text-5xl">Cook something good</h1>
      <p class="mt-3 text-ink-2">
        {{ RECIPES.length }} recipes with real macros, ingredient lists and steps. Anything you open can be dropped straight into your week.
      </p>
    </header>

    <div class="mt-8 space-y-4">
      <div class="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div class="flex flex-wrap gap-1.5" role="group" aria-label="Meal type">
          <button v-for="m in meals" :key="m.value" type="button" class="chip px-4" :aria-pressed="meal === m.value" @click="meal = m.value">
            {{ m.label }}
          </button>
        </div>
        <div class="flex flex-col gap-2 sm:flex-row">
          <div class="relative sm:w-72">
            <AppIcon name="search" class="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-ink-3" />
            <input v-model="query" type="search" class="field pl-9" placeholder="Search name, cuisine or ingredient" aria-label="Search recipes" />
          </div>
          <div>
            <label class="sr-only" for="sort">Sort recipes</label>
            <select id="sort" v-model="sort" class="field sm:w-56">
              <option value="protein">Protein density</option>
              <option value="kcal">Fewest calories</option>
              <option value="time">Quickest</option>
              <option value="cost">Cheapest</option>
            </select>
          </div>
        </div>
      </div>

      <div class="flex flex-wrap items-center gap-2">
        <button v-for="t in quickTags" :key="t" type="button" class="chip" :aria-pressed="activeTags.includes(t)" @click="toggleTag(t)">
          {{ t }}
        </button>
        <span class="mx-1 hidden h-5 w-px bg-line sm:block" aria-hidden="true" />
        <button type="button" class="chip" :aria-pressed="fitsProfile" @click="fitsProfile = !fitsProfile">
          <AppIcon name="sliders" class="size-4" /> Fits my profile
        </button>
        <button type="button" class="chip" :aria-pressed="onlyFavorites" @click="onlyFavorites = !onlyFavorites">
          <AppIcon name="heart" class="size-4" :filled="onlyFavorites" /> Favorites
        </button>
      </div>
    </div>

    <p class="mt-6 text-sm text-ink-2" role="status" aria-live="polite">
      {{ results.length }} {{ results.length === 1 ? 'recipe' : 'recipes' }}
      <button v-if="hasFilters" type="button" class="ml-2 font-semibold text-moss underline-offset-4 hover:underline" @click="reset">Clear filters</button>
    </p>

    <ul v-if="results.length" class="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      <li v-for="(r, i) in results" :key="r.id" class="rise" :style="{ animationDelay: `${Math.min(i, 11) * 30}ms` }">
        <RecipeCard :recipe="r" heading="h2" class="h-full" />
      </li>
    </ul>

    <div v-else class="surface-soft mt-4 grid place-items-center gap-3 px-6 py-16 text-center">
      <span class="text-5xl" aria-hidden="true">🥗</span>
      <h2 class="text-2xl">Nothing matches that</h2>
      <p class="max-w-md text-sm text-ink-2">
        {{ onlyFavorites ? 'You haven’t saved any favorites that match yet. Tap the heart on a recipe to save it.' : 'Try fewer filters, or turn off “Fits my profile” to see recipes outside your dietary settings.' }}
      </p>
      <button type="button" class="btn btn-secondary" @click="reset">Reset filters</button>
    </div>
  </div>
</template>
