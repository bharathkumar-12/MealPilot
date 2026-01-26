<template>
  <div class="min-h-[calc(100vh-8rem)]">
    <div class="container-page py-8">
      <div class="max-w-3xl mx-auto">
        <!-- Header -->
        <div class="flex items-center justify-between mb-8 animate-fade-in">
          <div>
            <h1 class="text-2xl font-bold text-slate-900">History</h1>
            <p class="text-slate-500 mt-1">Your recent meal planning queries</p>
          </div>
          <button
            v-if="history.entries.value.length"
            @click="clearHistory"
            class="btn-ghost text-sm text-red-600 hover:text-red-700 hover:bg-red-50"
          >
            Clear All
          </button>
        </div>

        <!-- History List -->
        <div v-if="history.entries.value.length" class="space-y-4">
          <div
            v-for="(entry, index) in history.entries.value"
            :key="entry.id"
            class="bg-white rounded-xl border border-slate-100 hover:border-slate-200 transition animate-slide-up"
            :style="{ animationDelay: `${index * 50}ms` }"
          >
            <div class="p-5">
              <!-- Query -->
              <div class="flex items-start gap-3 mb-3">
                <div
                  class="w-8 h-8 rounded-lg bg-green-100 flex items-center justify-center flex-shrink-0"
                >
                  <svg
                    class="w-4 h-4 text-green-600"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    viewBox="0 0 24 24"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      d="M8.625 12a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H8.25m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H12m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 01-2.555-.337A5.972 5.972 0 015.41 20.97a5.969 5.969 0 01-.474-.065 4.48 4.48 0 00.978-2.025c.09-.457-.133-.901-.467-1.226C3.93 16.178 3 14.189 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25z"
                    />
                  </svg>
                </div>
                <div class="flex-1">
                  <p class="font-medium text-slate-900">{{ entry.query }}</p>
                  <p class="text-xs text-slate-400 mt-1">
                    {{ formatDate(entry.timestamp) }}
                  </p>
                </div>
                <button
                  @click="removeEntry(entry.id)"
                  class="p-1.5 rounded-lg hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition"
                  aria-label="Remove entry"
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
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                </button>
              </div>

              <!-- Response Preview -->
              <div class="pl-11">
                <div class="bg-slate-50 rounded-lg p-4">
                  <h4
                    v-if="entry.response.title"
                    class="font-medium text-slate-800 text-sm mb-1"
                  >
                    {{ entry.response.title }}
                  </h4>
                  <p class="text-sm text-slate-600 line-clamp-2">
                    {{ entry.response.summary }}
                  </p>

                  <!-- Quick Stats -->
                  <div
                    v-if="entry.response.meals?.length"
                    class="flex items-center gap-3 mt-3 text-xs text-slate-500"
                  >
                    <span class="flex items-center gap-1">
                      <svg
                        class="w-3.5 h-3.5"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2"
                        viewBox="0 0 24 24"
                      >
                        <path
                          stroke-linecap="round"
                          stroke-linejoin="round"
                          d="M12 8.25v-1.5m0 1.5c-1.355 0-2.697.056-4.024.166C6.845 8.51 6 9.473 6 10.608v2.513m6-4.87c1.355 0 2.697.055 4.024.165C17.155 8.51 18 9.473 18 10.608v2.513m-3-4.87v-1.5m-6 1.5v-1.5m12 9.75l-1.5.75a3.354 3.354 0 01-3 0 3.354 3.354 0 00-3 0 3.354 3.354 0 01-3 0 3.354 3.354 0 00-3 0 3.354 3.354 0 01-3 0L3 16.5m18-12.75H3"
                        />
                      </svg>
                      {{ entry.response.meals.length }} meals
                    </span>
                    <span class="flex items-center gap-1">
                      <svg
                        class="w-3.5 h-3.5"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2"
                        viewBox="0 0 24 24"
                      >
                        <path
                          stroke-linecap="round"
                          stroke-linejoin="round"
                          d="M15.362 5.214A8.252 8.252 0 0112 21 8.25 8.25 0 016.038 7.048 8.287 8.287 0 009 9.6a8.983 8.983 0 013.361-6.867 8.21 8.21 0 003 2.48z"
                        />
                      </svg>
                      {{ getTotalCalories(entry.response.meals) }} cal total
                    </span>
                  </div>
                </div>

                <!-- Action -->
                <button
                  @click="reuseQuery(entry.query)"
                  class="mt-3 text-sm text-green-600 hover:text-green-700 font-medium flex items-center gap-1 transition"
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
                      d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182m0-4.991v4.99"
                    />
                  </svg>
                  Ask again
                </button>
              </div>
            </div>
          </div>
        </div>

        <!-- Empty State -->
        <div v-else class="text-center py-16 animate-fade-in">
          <div
            class="w-16 h-16 mx-auto bg-slate-100 rounded-2xl flex items-center justify-center mb-4"
          >
            <svg
              class="w-8 h-8 text-slate-400"
              fill="none"
              stroke="currentColor"
              stroke-width="1.5"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </div>
          <h2 class="text-lg font-medium text-slate-900 mb-2">
            No history yet
          </h2>
          <p class="text-slate-500 mb-6 max-w-sm mx-auto">
            Your meal planning queries will appear here. Start a conversation to
            see your history.
          </p>
          <NuxtLink
            to="/chat"
            class="btn btn-primary inline-flex items-center gap-2"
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
                d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z"
              />
            </svg>
            Start Planning
          </NuxtLink>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
  import { useHistory } from '~/composables/useHistory';
  import type { Meal } from '~/types/ai';

  const history = useHistory();
  const router = useRouter();

  onMounted(() => {
    history.load();
  });

  function formatDate(timestamp: number): string {
    const date = new Date(timestamp);
    const now = new Date();
    const diff = now.getTime() - date.getTime();

    // Less than 1 hour
    if (diff < 3600000) {
      const minutes = Math.floor(diff / 60000);
      return minutes <= 1 ? 'Just now' : `${minutes} minutes ago`;
    }

    // Less than 24 hours
    if (diff < 86400000) {
      const hours = Math.floor(diff / 3600000);
      return `${hours} hour${hours > 1 ? 's' : ''} ago`;
    }

    // Less than 7 days
    if (diff < 604800000) {
      const days = Math.floor(diff / 86400000);
      return `${days} day${days > 1 ? 's' : ''} ago`;
    }

    // Older
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  }

  function getTotalCalories(meals: Meal[]): number {
    return meals.reduce((sum, meal) => sum + meal.calories, 0);
  }

  function removeEntry(id: string) {
    history.remove(id);
  }

  function clearHistory() {
    if (confirm('Are you sure you want to clear all history?')) {
      history.clear();
    }
  }

  function reuseQuery(query: string) {
    // Navigate to chat with the query as a parameter
    router.push({ path: '/chat', query: { q: query } });
  }

  // Page meta
  useHead({
    title: 'History | MealPilot',
    meta: [{ name: 'description', content: 'View your meal planning history' }],
  });
</script>

<style scoped>
  .line-clamp-2 {
    display: -webkit-box;
    -webkit-line-clamp: 2;
    line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }
</style>
