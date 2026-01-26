<template>
  <div class="min-h-screen flex flex-col bg-white">
    <!-- Skip Link -->
    <a
      href="#main"
      class="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:bg-white focus:text-green-700 focus:px-4 focus:py-2 focus:rounded-lg focus:shadow-lg"
    >
      Skip to content
    </a>

    <!-- Minimal Header -->
    <header
      class="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-slate-100"
    >
      <nav
        class="container-page flex items-center justify-between h-14"
        aria-label="Primary"
      >
        <!-- Logo -->
        <NuxtLink to="/" class="flex items-center gap-2.5 group">
          <div
            class="w-8 h-8 rounded-lg bg-green-600 flex items-center justify-center group-hover:bg-green-700 transition"
          >
            <svg
              class="w-5 h-5 text-white"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 014.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15.3M14.25 3.104c.251.023.501.05.75.082M19.8 15.3l-1.57.393A9.065 9.065 0 0112 15a9.065 9.065 0 00-6.23.693L5 14.5m14.8.8l1.402 1.402c1.232 1.232.65 3.318-1.067 3.611A48.309 48.309 0 0112 21c-2.773 0-5.491-.235-8.135-.687-1.718-.293-2.3-2.379-1.067-3.61L5 14.5"
              />
            </svg>
          </div>
          <span class="font-bold text-lg text-slate-900 tracking-tight"
            >MealPilot</span
          >
        </NuxtLink>

        <!-- Center Nav -->
        <ul class="hidden md:flex items-center gap-1 text-sm font-medium">
          <li>
            <NuxtLink
              to="/"
              class="px-3 py-2 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-50 transition"
              exact-active-class="bg-green-50 text-green-700"
            >
              Home
            </NuxtLink>
          </li>
          <li>
            <NuxtLink
              to="/chat"
              class="px-3 py-2 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-50 transition"
              active-class="bg-green-50 text-green-700"
            >
              AI Chat
            </NuxtLink>
          </li>
          <li>
            <NuxtLink
              to="/history"
              class="px-3 py-2 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-50 transition"
              active-class="bg-green-50 text-green-700"
            >
              History
            </NuxtLink>
          </li>
        </ul>

        <!-- CTA -->
        <div class="flex items-center gap-2">
          <NuxtLink
            to="/chat"
            class="hidden sm:flex items-center gap-2 btn btn-primary text-sm px-4 py-2"
          >
            <svg
              class="w-4 h-4"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456z"
              />
            </svg>
            Start Chat
          </NuxtLink>

          <!-- Mobile menu button -->
          <button
            @click="mobileMenuOpen = !mobileMenuOpen"
            class="md:hidden p-2 rounded-lg hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-green-500"
            :aria-label="mobileMenuOpen ? 'Close menu' : 'Open menu'"
          >
            <svg
              v-if="!mobileMenuOpen"
              class="w-5 h-5 text-slate-600"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
            <svg
              v-else
              class="w-5 h-5 text-slate-600"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>
      </nav>

      <!-- Mobile Menu -->
      <div
        v-if="mobileMenuOpen"
        class="md:hidden border-t border-slate-100 bg-white animate-fade-in"
      >
        <ul class="p-4 space-y-1">
          <li>
            <NuxtLink
              to="/"
              class="block px-4 py-3 rounded-lg text-slate-700 hover:bg-slate-50 transition"
              exact-active-class="bg-green-50 text-green-700"
              @click="mobileMenuOpen = false"
            >
              Home
            </NuxtLink>
          </li>
          <li>
            <NuxtLink
              to="/chat"
              class="block px-4 py-3 rounded-lg text-slate-700 hover:bg-slate-50 transition"
              active-class="bg-green-50 text-green-700"
              @click="mobileMenuOpen = false"
            >
              AI Chat
            </NuxtLink>
          </li>
          <li>
            <NuxtLink
              to="/history"
              class="block px-4 py-3 rounded-lg text-slate-700 hover:bg-slate-50 transition"
              active-class="bg-green-50 text-green-700"
              @click="mobileMenuOpen = false"
            >
              History
            </NuxtLink>
          </li>
        </ul>
      </div>
    </header>

    <!-- Main Content -->
    <main id="main" class="flex-1">
      <slot />
    </main>

    <!-- Minimal Footer -->
    <footer class="border-t border-slate-100 py-8 mt-auto">
      <div class="container-page">
        <div
          class="flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-slate-500"
        >
          <div class="flex items-center gap-2">
            <div
              class="w-5 h-5 rounded bg-green-600 flex items-center justify-center"
            >
              <svg
                class="w-3 h-3 text-white"
                fill="none"
                stroke="currentColor"
                stroke-width="2.5"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5"
                />
              </svg>
            </div>
            <span class="font-medium text-slate-700">MealPilot</span>
          </div>
          <p>AI-powered meal planning · No account needed</p>
        </div>
      </div>
    </footer>
  </div>
</template>

<script setup lang="ts">
  const mobileMenuOpen = ref(false);

  // Close menu on route change
  const route = useRoute();
  watch(
    () => route.path,
    () => {
      mobileMenuOpen.value = false;
    },
  );
</script>
