<script setup lang="ts">
import { DIET_LABELS, type Recipe } from '~~/data/recipes';

const props = withDefaults(defineProps<{ recipe: Recipe; layout?: 'card' | 'row'; heading?: 'h2' | 'h3' }>(), { layout: 'card', heading: 'h3' });

const { open } = useRecipeDialog();
const { isFavorite, toggle } = useFavorites();
const fav = computed(() => isFavorite(props.recipe.id));
</script>

<template>
  <article
    class="group relative flex overflow-hidden rounded-2xl border border-line bg-white transition duration-200 hover:-translate-y-0.5 hover:shadow-card focus-within:shadow-card"
    :class="layout === 'row' ? 'items-center gap-3 p-3' : 'flex-col'"
  >
    <RecipeTile :recipe="recipe" :size="layout === 'row' ? 'sm' : 'lg'" :class="layout === 'row' ? '' : '!h-36 rounded-none !text-6xl'" />

    <div :class="layout === 'row' ? 'min-w-0 flex-1 pr-8' : 'flex flex-1 flex-col gap-2 p-4'">
      <component :is="heading" class="font-display text-[1.0625rem] leading-snug">
        <!-- Stretched button: the whole card opens the recipe. -->
        <button
          type="button"
          class="text-left outline-offset-4 after:absolute after:inset-0 after:content-['']"
          @click="open(recipe.id)"
        >
          {{ recipe.name }}
        </button>
      </component>

      <p v-if="layout !== 'row'" class="line-clamp-2 text-sm text-ink-2">{{ recipe.blurb }}</p>

      <div class="mt-auto flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-ink-2" :class="layout === 'row' ? 'mt-1' : 'pt-1'">
        <span class="inline-flex items-center gap-1"><AppIcon name="flame" class="text-tomato" />{{ recipe.kcal }} kcal</span>
        <span class="inline-flex items-center gap-1"><AppIcon name="dumbbell" />{{ recipe.protein }} g protein</span>
        <span class="inline-flex items-center gap-1"><AppIcon name="clock" />{{ recipe.minutes }} min</span>
      </div>

      <div v-if="layout !== 'row'" class="flex flex-wrap gap-1.5 pt-1">
        <span class="tag bg-moss-soft text-moss-dark">{{ DIET_LABELS[recipe.diet] }}</span>
        <span v-for="t in recipe.tags.slice(0, 2)" :key="t" class="tag">{{ t }}</span>
      </div>
    </div>

    <button
      type="button"
      class="icon-btn absolute top-2.5 right-2.5 z-10 bg-white/90 backdrop-blur"
      :class="fav ? 'text-tomato' : ''"
      :aria-pressed="fav"
      :aria-label="fav ? `Remove ${recipe.name} from favorites` : `Save ${recipe.name} to favorites`"
      @click.stop="toggle(recipe.id)"
    >
      <AppIcon name="heart" :filled="fav" />
    </button>
  </article>
</template>
