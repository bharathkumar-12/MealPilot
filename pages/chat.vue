<template>
  <div class="min-h-[calc(100vh-8rem)]">
    <!-- Mock Mode Banner -->
    <div
      v-if="ai.isMockMode.value"
      class="bg-amber-50 border-b border-amber-200"
    >
      <div
        class="container-page py-2 flex items-center justify-center gap-2 text-sm text-amber-700"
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
            d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
          />
        </svg>
        <span
          ><strong>Demo Mode</strong> — Showing sample meal suggestions. Add
          your OpenAI API key for personalized results.</span
        >
      </div>
    </div>

    <!-- Chat Container -->
    <div class="container-page py-8">
      <div class="max-w-3xl mx-auto">
        <!-- Header -->
        <div class="text-center mb-8 animate-fade-in">
          <h1 class="text-2xl font-bold text-slate-900 mb-2">
            AI Meal Planner
          </h1>
          <p class="text-slate-500">
            Describe your goals, preferences, or ask any nutrition question
          </p>
        </div>

        <!-- Context Chips -->
        <div class="flex flex-wrap gap-2 justify-center mb-8 animate-slide-up">
          <button
            v-for="chip in contextChips"
            :key="chip.value"
            @click="toggleContext(chip)"
            :class="[
              'chip transition',
              selectedContexts.includes(chip.value) ? 'chip-active' : '',
            ]"
          >
            {{ chip.label }}
          </button>
        </div>

        <!-- Messages -->
        <div class="space-y-6 mb-8" ref="messagesContainer">
          <div v-for="(message, index) in ai.messages.value" :key="index">
            <!-- User Message -->
            <div
              v-if="message.role === 'user'"
              class="flex justify-end animate-slide-up"
            >
              <div
                class="max-w-[85%] bg-green-600 text-white rounded-2xl rounded-tr-md px-4 py-3"
              >
                <p>{{ message.content }}</p>
              </div>
            </div>

            <!-- AI Response -->
            <div v-else class="animate-slide-up">
              <div
                class="bg-slate-50 rounded-2xl rounded-tl-md p-5 border border-slate-100"
              >
                <!-- Demo Badge -->
                <div
                  v-if="ai.isMockMode.value"
                  class="inline-flex items-center gap-1 px-2 py-0.5 bg-amber-100 text-amber-700 rounded-full text-xs font-medium mb-3"
                >
                  <svg
                    class="w-3 h-3"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    viewBox="0 0 24 24"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
                    />
                  </svg>
                  Sample Result
                </div>

                <!-- Response Title -->
                <h3
                  v-if="message.response?.title"
                  class="font-semibold text-slate-900 mb-2"
                >
                  {{ message.response.title }}
                </h3>

                <!-- Summary -->
                <p class="text-slate-700 leading-relaxed">
                  {{ message.response?.summary || message.content }}
                </p>

                <!-- Meals Grid -->
                <div
                  v-if="message.response?.meals?.length"
                  class="mt-5 grid gap-3"
                >
                  <div
                    v-for="meal in message.response.meals"
                    :key="meal.name"
                    class="bg-white rounded-xl p-4 border border-slate-100 hover:border-green-200 transition"
                  >
                    <div class="flex items-start justify-between gap-3">
                      <div class="flex-1">
                        <h4 class="font-medium text-slate-900">
                          {{ meal.name }}
                        </h4>
                        <p class="text-sm text-slate-500 mt-1">
                          {{ meal.description }}
                        </p>
                        <div
                          class="flex items-center gap-3 mt-2 text-xs text-slate-400"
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
                                d="M15.362 5.214A8.252 8.252 0 0112 21 8.25 8.25 0 016.038 7.048 8.287 8.287 0 009 9.6a8.983 8.983 0 013.361-6.867 8.21 8.21 0 003 2.48z"
                              />
                            </svg>
                            {{ meal.calories }} cal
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
                                d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z"
                              />
                            </svg>
                            {{ meal.prepTime }}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div
                      v-if="meal.tags?.length"
                      class="flex flex-wrap gap-1.5 mt-3"
                    >
                      <span
                        v-for="tag in meal.tags"
                        :key="tag"
                        class="text-xs px-2 py-0.5 bg-slate-100 text-slate-600 rounded-full"
                      >
                        {{ tag }}
                      </span>
                    </div>
                  </div>
                </div>

                <!-- Insights -->
                <div
                  v-if="message.response?.insights?.length"
                  class="mt-5 grid sm:grid-cols-3 gap-3"
                >
                  <div
                    v-for="insight in message.response.insights"
                    :key="insight.label"
                    class="bg-white rounded-lg p-3 border border-slate-100"
                  >
                    <p class="text-xs text-slate-500 uppercase tracking-wide">
                      {{ insight.label }}
                    </p>
                    <div class="flex items-center gap-2 mt-1">
                      <span class="text-lg font-semibold text-slate-900">{{
                        insight.value
                      }}</span>
                      <span
                        :class="[
                          'text-xs font-medium',
                          getTrendClass(insight.trend),
                        ]"
                      >
                        {{ getTrendIcon(insight.trend) }}
                      </span>
                    </div>
                  </div>
                </div>

                <!-- Explanation -->
                <div
                  v-if="message.response?.explanation"
                  class="mt-4 pt-4 border-t border-slate-100"
                >
                  <p class="text-sm text-slate-600 leading-relaxed">
                    {{ message.response.explanation }}
                  </p>
                </div>

                <!-- Follow-up Suggestions -->
                <div
                  v-if="message.response?.followUp?.length"
                  class="mt-4 flex flex-wrap gap-2"
                >
                  <button
                    v-for="suggestion in message.response.followUp"
                    :key="suggestion"
                    @click="sendFollowUp(suggestion)"
                    class="text-sm px-3 py-1.5 bg-green-50 text-green-700 rounded-full hover:bg-green-100 transition"
                  >
                    {{ suggestion }}
                  </button>
                </div>
              </div>
            </div>
          </div>

          <!-- Loading State -->
          <div v-if="ai.isLoading.value" class="animate-fade-in">
            <div
              class="bg-slate-50 rounded-2xl rounded-tl-md p-5 border border-slate-100"
            >
              <div class="flex items-center gap-3">
                <div class="flex gap-1">
                  <span
                    class="w-2 h-2 bg-green-400 rounded-full animate-bounce"
                    style="animation-delay: 0ms"
                  ></span>
                  <span
                    class="w-2 h-2 bg-green-400 rounded-full animate-bounce"
                    style="animation-delay: 150ms"
                  ></span>
                  <span
                    class="w-2 h-2 bg-green-400 rounded-full animate-bounce"
                    style="animation-delay: 300ms"
                  ></span>
                </div>
                <span class="text-sm text-slate-500">Thinking...</span>
              </div>
            </div>
          </div>

          <!-- Error State -->
          <div v-if="ai.error.value" class="animate-fade-in">
            <div
              class="bg-red-50 text-red-700 rounded-xl p-4 border border-red-100"
            >
              <p class="text-sm">{{ ai.error.value }}</p>
            </div>
          </div>
        </div>

        <!-- Empty State -->
        <div
          v-if="!ai.messages.value.length && !ai.isLoading.value"
          class="text-center py-12 animate-fade-in"
        >
          <div
            class="w-16 h-16 mx-auto bg-green-50 rounded-2xl flex items-center justify-center mb-4"
          >
            <svg
              class="w-8 h-8 text-green-600"
              fill="none"
              stroke="currentColor"
              stroke-width="1.5"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z"
              />
            </svg>
          </div>
          <h2 class="text-lg font-medium text-slate-900 mb-2">
            Start a conversation
          </h2>
          <p class="text-slate-500 mb-6 max-w-md mx-auto">
            Ask me anything about meal planning, nutrition, or healthy eating
            habits.
          </p>
          <div class="flex flex-wrap justify-center gap-2">
            <button
              v-for="example in examplePrompts"
              :key="example"
              @click="sendMessage(example)"
              class="text-sm px-4 py-2 bg-slate-50 text-slate-700 rounded-lg hover:bg-slate-100 transition border border-slate-200"
            >
              {{ example }}
            </button>
          </div>
        </div>

        <!-- Input Area -->
        <div
          class="sticky bottom-4 bg-white rounded-2xl shadow-lg border border-slate-200 p-2"
        >
          <form @submit.prevent="handleSubmit" class="flex items-end gap-2">
            <textarea
              v-model="input"
              @keydown.enter.exact.prevent="handleSubmit"
              placeholder="Describe your meal preferences or ask a question..."
              rows="1"
              class="flex-1 resize-none px-4 py-3 text-slate-900 placeholder:text-slate-400 bg-transparent focus:outline-none"
              :disabled="ai.isLoading.value"
            ></textarea>
            <button
              type="submit"
              :disabled="!input.trim() || ai.isLoading.value"
              class="flex-shrink-0 w-10 h-10 bg-green-600 text-white rounded-xl hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition flex items-center justify-center"
            >
              <svg
                class="w-5 h-5"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5"
                />
              </svg>
            </button>
          </form>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
  import { useAI } from '~/composables/useAI';

  const ai = useAI();
  const input = ref('');
  const messagesContainer = ref<HTMLElement | null>(null);

  const contextChips = [
    { label: 'Weight Loss', value: 'weight_loss' },
    { label: 'Muscle Gain', value: 'muscle_gain' },
    { label: 'Quick Meals', value: 'quick' },
    { label: 'Budget Friendly', value: 'budget' },
    { label: 'Vegetarian', value: 'vegetarian' },
    { label: 'High Protein', value: 'high_protein' },
  ];

  const selectedContexts = ref<string[]>([]);

  const examplePrompts = [
    'Plan my meals for the week',
    'Quick high-protein breakfast ideas',
    'Budget meal prep suggestions',
  ];

  function toggleContext(chip: { label: string; value: string }) {
    const index = selectedContexts.value.indexOf(chip.value);
    if (index > -1) {
      selectedContexts.value.splice(index, 1);
    } else {
      selectedContexts.value.push(chip.value);
    }

    // Update AI context
    ai.setContext({
      dietary: selectedContexts.value.filter((c) =>
        ['vegetarian', 'high_protein'].includes(c),
      ),
      goal: selectedContexts.value.find((c) =>
        ['weight_loss', 'muscle_gain', 'maintenance'].includes(c),
      ) as any,
      time: selectedContexts.value.includes('quick') ? 'quick' : undefined,
      budget: selectedContexts.value.includes('budget') ? 'low' : undefined,
    });
  }

  async function handleSubmit() {
    if (!input.value.trim() || ai.isLoading.value) return;
    const message = input.value;
    input.value = '';
    await ai.sendMessage(message);
    scrollToBottom();
  }

  async function sendMessage(message: string) {
    await ai.sendMessage(message);
    scrollToBottom();
  }

  async function sendFollowUp(suggestion: string) {
    await sendMessage(suggestion);
  }

  function scrollToBottom() {
    nextTick(() => {
      window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
    });
  }

  function getTrendClass(trend: string) {
    const classes = {
      up: 'text-green-600',
      down: 'text-red-500',
      neutral: 'text-slate-400',
    };
    return classes[trend as keyof typeof classes] || classes.neutral;
  }

  function getTrendIcon(trend: string) {
    const icons = {
      up: '↑',
      down: '↓',
      neutral: '→',
    };
    return icons[trend as keyof typeof icons] || icons.neutral;
  }

  // Page meta
  useHead({
    title: 'AI Chat | MealPilot',
    meta: [
      {
        name: 'description',
        content: 'Get personalized meal recommendations powered by AI',
      },
    ],
  });
</script>
