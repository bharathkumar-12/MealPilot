<script setup lang="ts">
import type { Recipe } from '~~/data/recipes';

/** Soft illustrated tile: a tinted background derived from the recipe's hue. */
defineProps<{ recipe: Pick<Recipe, 'emoji' | 'hue'>; size?: 'sm' | 'md' | 'lg' }>();
</script>

<template>
  <div
    aria-hidden="true"
    class="relative grid shrink-0 place-items-center overflow-hidden rounded-2xl"
    :class="{
      'size-12 text-2xl': size === 'sm',
      'size-16 text-3xl': !size || size === 'md',
      'h-44 w-full text-7xl sm:h-52': size === 'lg',
    }"
    :style="{
      background: `radial-gradient(120% 120% at 20% 10%, hsl(${recipe.hue} 70% 96%) 0%, hsl(${recipe.hue} 55% 88%) 100%)`,
    }"
  >
    <span class="drop-shadow-sm select-none">{{ recipe.emoji }}</span>
  </div>
</template>
