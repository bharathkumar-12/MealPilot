<script setup lang="ts">
import { AISLE_LABELS } from '~~/data/ingredients';

useSeoMeta({
  title: 'Shopping list',
  description: 'One shopping list for the whole week, merged across recipes, scaled to your household and sorted by aisle.',
});

const g = useGroceries();
const { profile } = useProfile();
const { totals, hasPlan } = usePlanner();
const ready = useAppReady();

const print = () => window.print();

const newItem = ref('');
function add() {
  g.addExtra(newItem.value);
  newItem.value = '';
}

const progress = computed(() => (g.totalCount.value ? Math.round((g.doneCount.value / g.totalCount.value) * 100) : 0));
const cost = computed(() => Math.round(totals.value.cost * profile.value.household));
</script>

<template>
  <div class="container-page py-8 sm:py-10">
    <header class="flex flex-wrap items-end justify-between gap-4">
      <div>
        <p class="eyebrow">Shopping list</p>
        <h1 class="mt-1 text-4xl sm:text-5xl">Shop once</h1>
        <p v-if="ready && hasPlan" class="mt-2 text-sm text-ink-2">
          {{ g.items.value.length }} ingredients for {{ profile.household }} {{ profile.household === 1 ? 'person' : 'people' }} · about ${{ cost }}
        </p>
      </div>
      <div v-if="ready && (hasPlan || g.state.value.extras.length)" class="no-print flex flex-wrap gap-2">
        <button type="button" class="btn btn-secondary btn-sm" @click="g.copy()"><AppIcon name="copy" /> Copy</button>
        <button type="button" class="btn btn-secondary btn-sm" @click="print"><AppIcon name="printer" /> Print</button>
        <button type="button" class="btn btn-ghost btn-sm" :disabled="!g.doneCount.value" @click="g.resetChecks()">Uncheck all</button>
      </div>
    </header>

    <div v-if="!ready" class="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3" aria-busy="true">
      <div v-for="i in 3" :key="i" class="skeleton h-64 !rounded-2xl" />
    </div>

    <div v-else-if="!hasPlan && !g.state.value.extras.length" class="surface mt-8 grid place-items-center gap-4 px-6 py-16 text-center">
      <span class="text-5xl" aria-hidden="true">🛒</span>
      <h2 class="text-3xl">Your list is empty</h2>
      <p class="max-w-md text-ink-2">Plan a few meals and MealPilot will total every ingredient, merge duplicates and sort them by aisle.</p>
      <NuxtLink to="/planner" class="btn btn-primary"><AppIcon name="calendar" /> Plan my week</NuxtLink>
    </div>

    <template v-else>
      <div class="no-print mt-6" role="group" aria-label="Shopping progress">
        <div class="flex items-center justify-between text-xs font-semibold text-ink-2">
          <span>{{ g.doneCount.value }} of {{ g.totalCount.value }} in the basket</span>
          <span class="tabular-nums">{{ progress }}%</span>
        </div>
        <div class="mt-1.5 h-2 overflow-hidden rounded-full bg-paper-3/70" role="progressbar" :aria-valuenow="progress" aria-valuemin="0" aria-valuemax="100" aria-label="Shopping progress">
          <div class="h-full rounded-full bg-moss transition-all duration-500" :style="{ width: progress + '%' }" />
        </div>
      </div>

      <div class="mt-6 columns-1 gap-4 md:columns-2 xl:columns-3 [&>section]:mb-4 [&>section]:break-inside-avoid">
        <section v-for="group in g.groups.value" :key="group.aisle" class="surface p-5">
          <h2 class="flex items-baseline justify-between text-xl">
            {{ AISLE_LABELS[group.aisle] }}
            <span class="font-sans text-xs font-medium text-ink-3">{{ group.items.length }}</span>
          </h2>
          <ul class="mt-3 divide-y divide-line">
            <li v-for="item in group.items" :key="item.key">
              <label class="flex cursor-pointer items-start gap-3 py-2.5">
                <input type="checkbox" class="peer mt-1 size-4 shrink-0 accent-moss" :checked="!!g.state.value.checked[item.key]" @change="g.toggle(item.key)" />
                <span class="min-w-0 flex-1 transition peer-checked:text-ink-3 peer-checked:line-through">
                  <span class="block text-sm font-medium">{{ titleCase(item.name) }}</span>
                  <span class="block truncate text-xs text-ink-3 no-print" :title="item.usedIn.join(', ')">{{ item.usedIn.join(' · ') }}</span>
                </span>
                <span class="text-sm font-semibold text-ink-2 tabular-nums">{{ formatQty(item.qty, item.unit) }}</span>
              </label>
            </li>
          </ul>
        </section>

        <section class="surface p-5">
          <h2 class="text-xl">Your extras</h2>
          <form class="no-print mt-3 flex gap-2" @submit.prevent="add">
            <label class="sr-only" for="extra">Add an item</label>
            <input id="extra" v-model="newItem" class="field" placeholder="Coffee, dish soap…" maxlength="80" />
            <button type="submit" class="btn btn-primary" :disabled="!newItem.trim()" aria-label="Add item"><AppIcon name="plus" /></button>
          </form>
          <ul v-if="g.state.value.extras.length" class="mt-2 divide-y divide-line">
            <li v-for="e in g.state.value.extras" :key="e.id" class="flex items-center gap-3 py-2.5">
              <input :id="`x-${e.id}`" type="checkbox" class="peer size-4 accent-moss" :checked="e.done" @change="g.toggleExtra(e.id)" />
              <label :for="`x-${e.id}`" class="flex-1 cursor-pointer text-sm font-medium peer-checked:text-ink-3 peer-checked:line-through">{{ e.text }}</label>
              <button type="button" class="icon-btn no-print" :aria-label="`Remove ${e.text}`" @click="g.removeExtra(e.id)"><AppIcon name="x" class="size-4" /></button>
            </li>
          </ul>
          <p v-else class="mt-3 text-sm text-ink-3">Anything else you need to pick up goes here.</p>
        </section>
      </div>

      <p class="no-print mt-2 text-xs text-ink-3">
        Staples like oil and spices are listed last so you can check the cupboard first. Quantities are rounded up to sensible shop sizes.
      </p>
    </template>
  </div>
</template>
