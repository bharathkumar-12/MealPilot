<script setup lang="ts">
import type { IconName } from '~/components/AppIcon.vue';

const route = useRoute();
const { profile, openDialog } = useProfile();
const { planned } = usePlanner();
const ready = useAppReady();

const nav: { to: string; label: string; icon: IconName }[] = [
  { to: '/planner', label: 'Planner', icon: 'calendar' },
  { to: '/recipes', label: 'Recipes', icon: 'book' },
  { to: '/groceries', label: 'Groceries', icon: 'cart' },
  { to: '/assistant', label: 'Assistant', icon: 'sparkles' },
];

const isActive = (to: string) => route.path === to || route.path.startsWith(`${to}/`);
</script>

<template>
  <div class="flex min-h-dvh flex-col">
    <a
      href="#main"
      class="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[70] focus:rounded-full focus:bg-moss focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
    >
      Skip to content
    </a>

    <header class="sticky top-0 z-40 border-b border-line/80 bg-paper/85 backdrop-blur-md">
      <div class="container-page flex h-16 items-center justify-between gap-4">
        <NuxtLink to="/" class="flex items-center gap-2.5" aria-label="MealPilot home">
          <svg viewBox="0 0 32 32" class="size-8" aria-hidden="true">
            <rect width="32" height="32" rx="9" fill="var(--color-moss)" />
            <circle cx="16" cy="16" r="8.5" fill="none" stroke="var(--color-paper)" stroke-width="2" />
            <path d="M16 9.5c-3 2.2-3.6 5.4-2 8.2 2.9-.4 4.7-2.4 5-5.4-.9-1.2-1.9-2.2-3-2.8z" fill="var(--color-butter)" />
          </svg>
          <span class="font-display text-xl font-semibold tracking-tight">MealPilot</span>
        </NuxtLink>

        <nav class="hidden items-center gap-1 md:flex" aria-label="Primary">
          <NuxtLink
            v-for="item in nav"
            :key="item.to"
            :to="item.to"
            class="relative inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium text-ink-2 transition hover:bg-paper-2 hover:text-ink"
            :class="isActive(item.to) ? 'bg-paper-2 !text-ink' : ''"
            :aria-current="isActive(item.to) ? 'page' : undefined"
          >
            <AppIcon :name="item.icon" />
            {{ item.label }}
            <span
              v-if="item.to === '/planner' && ready && planned"
              class="rounded-full bg-moss px-1.5 text-[0.6875rem] font-bold text-white"
              :aria-label="`${planned} meals planned`"
            >
              {{ planned }}
            </span>
          </NuxtLink>
        </nav>

        <button type="button" class="btn btn-secondary btn-sm" @click="openDialog">
          <AppIcon name="sliders" />
          <span class="hidden sm:inline">{{ ready ? profile.kcal.toLocaleString() : '2,000' }} kcal ·</span>
          Profile
        </button>
      </div>
    </header>

    <main id="main" class="flex-1 pb-24 md:pb-0">
      <slot />
    </main>

    <footer class="border-t border-line py-8 text-sm text-ink-3 max-md:hidden">
      <div class="container-page flex flex-wrap items-center justify-between gap-3">
        <p>
          MealPilot is a portfolio project. Your plan stays in this browser; nothing is uploaded. Not medical advice.
        </p>
        <p>Built with Nuxt 3, Vue 3 &amp; Tailwind CSS 4</p>
      </div>
    </footer>

    <!-- Mobile tab bar -->
    <nav
      class="fixed inset-x-0 bottom-0 z-40 grid grid-cols-4 border-t border-line bg-paper/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-md md:hidden"
      aria-label="Primary"
    >
      <NuxtLink
        v-for="item in nav"
        :key="item.to"
        :to="item.to"
        class="flex flex-col items-center gap-1 py-2.5 text-[0.6875rem] font-semibold text-ink-3"
        :class="isActive(item.to) ? '!text-moss' : ''"
        :aria-current="isActive(item.to) ? 'page' : undefined"
      >
        <AppIcon :name="item.icon" class="size-5" />
        {{ item.label }}
      </NuxtLink>
    </nav>

    <RecipeDialog />
    <ProfileDialog />
    <ToastHost />
  </div>
</template>
