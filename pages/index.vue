<template>
  <div>
    <!-- Hero Section -->
    <section class="relative overflow-hidden">
      <div class="container-page py-16 md:py-24">
        <div class="max-w-3xl mx-auto text-center">
          <!-- Badge -->
          <div
            class="inline-flex items-center gap-2 px-3 py-1.5 bg-green-50 text-green-700 rounded-full text-sm font-medium mb-6 animate-fade-in"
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
            Powered by AI
          </div>

          <!-- Headline -->
          <h1
            class="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 tracking-tight animate-slide-up"
          >
            Meal planning,
            <span class="text-green-600">reimagined</span>
          </h1>

          <!-- Subheadline -->
          <p
            class="mt-6 text-lg md:text-xl text-slate-600 max-w-2xl mx-auto animate-slide-up stagger-1"
          >
            Get personalized meal recommendations in seconds. Just describe your
            goals, preferences, or ask any nutrition question.
          </p>

          <!-- CTA -->
          <div
            class="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4 animate-slide-up stagger-2"
          >
            <NuxtLink
              to="/chat"
              class="btn btn-primary text-base px-6 py-3 w-full sm:w-auto"
            >
              Start Planning Free
            </NuxtLink>
            <a
              href="#how-it-works"
              class="text-slate-600 hover:text-slate-900 font-medium flex items-center gap-1 transition"
            >
              See how it works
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
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </a>
          </div>

          <!-- Trust Signal -->
          <p class="mt-6 text-sm text-slate-400 animate-fade-in stagger-3">
            No account required · Results in seconds · 100% private
          </p>
        </div>

        <!-- Preview Card -->
        <div class="mt-16 max-w-2xl mx-auto animate-slide-up stagger-4">
          <div
            class="bg-slate-50 rounded-2xl border border-slate-100 p-6 shadow-sm"
          >
            <!-- Mock Chat Input -->
            <div
              class="bg-white rounded-xl border border-slate-200 p-3 flex items-center gap-3"
            >
              <div class="flex-1 text-slate-400 text-sm">
                "Plan a high-protein week of meals under $50..."
              </div>
              <div
                class="w-8 h-8 bg-green-600 rounded-lg flex items-center justify-center"
              >
                <svg
                  class="w-4 h-4 text-white"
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
              </div>
            </div>

            <!-- Mock Response Preview -->
            <div class="mt-4 grid sm:grid-cols-3 gap-3">
              <div
                v-for="i in 3"
                :key="i"
                class="bg-white rounded-lg p-3 border border-slate-100"
              >
                <div class="h-2 w-3/4 bg-slate-200 rounded"></div>
                <div class="h-2 w-1/2 bg-slate-100 rounded mt-2"></div>
                <div class="flex gap-1 mt-3">
                  <div class="h-4 w-12 bg-green-100 rounded-full"></div>
                  <div class="h-4 w-10 bg-slate-100 rounded-full"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- How It Works -->
    <section id="how-it-works" class="py-16 md:py-24 border-t border-slate-100">
      <div class="container-page">
        <div class="text-center max-w-xl mx-auto mb-12">
          <h2 class="text-2xl md:text-3xl font-bold text-slate-900">
            How it works
          </h2>
          <p class="mt-3 text-slate-600">Three simple steps to better meals</p>
        </div>

        <div class="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          <div v-for="(step, i) in steps" :key="i" class="text-center">
            <div
              class="w-12 h-12 mx-auto bg-green-50 rounded-xl flex items-center justify-center mb-4"
            >
              <span class="text-lg font-bold text-green-600">{{ i + 1 }}</span>
            </div>
            <h3 class="font-semibold text-slate-900 mb-2">{{ step.title }}</h3>
            <p class="text-sm text-slate-500">{{ step.description }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Features -->
    <section class="py-16 md:py-24 bg-slate-50">
      <div class="container-page">
        <div class="text-center max-w-xl mx-auto mb-12">
          <h2 class="text-2xl md:text-3xl font-bold text-slate-900">
            Built for real life
          </h2>
          <p class="mt-3 text-slate-600">Features that actually matter</p>
        </div>

        <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          <div
            v-for="feature in features"
            :key="feature.title"
            class="bg-white rounded-xl p-6 border border-slate-100 hover:border-green-200 transition"
          >
            <div
              class="w-10 h-10 bg-green-50 rounded-lg flex items-center justify-center mb-4 text-green-600"
              v-html="feature.icon"
            ></div>
            <h3 class="font-semibold text-slate-900 mb-2">
              {{ feature.title }}
            </h3>
            <p class="text-sm text-slate-500">{{ feature.description }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="py-16 md:py-24">
      <div class="container-page">
        <div class="max-w-2xl mx-auto text-center">
          <h2 class="text-2xl md:text-3xl font-bold text-slate-900 mb-4">
            Ready to simplify your meals?
          </h2>
          <p class="text-slate-600 mb-8">
            Start planning smarter today. No signup required.
          </p>
          <NuxtLink
            to="/chat"
            class="btn btn-primary text-base px-8 py-3 inline-flex items-center gap-2"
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
                d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z"
              />
            </svg>
            Try MealPilot Now
          </NuxtLink>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
  const steps = [
    {
      title: 'Describe your needs',
      description:
        'Tell us your goals, dietary preferences, budget, or what ingredients you have.',
    },
    {
      title: 'Get instant recommendations',
      description:
        'Our AI generates personalized meal plans with nutritional insights.',
    },
    {
      title: 'Cook & enjoy',
      description: 'Follow simple suggestions tailored to your lifestyle.',
    },
  ];

  const iconBolt =
    '<svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" /></svg>';
  const iconTarget =
    '<svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="3" /></svg>';
  const iconCurrency =
    '<svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 6v12m-3-2.818l.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>';
  const iconClock =
    '<svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>';
  const iconShield =
    '<svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" /></svg>';
  const iconSparkle =
    '<svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z" /></svg>';

  const features = [
    {
      icon: iconBolt,
      title: 'Instant Results',
      description:
        'Get meal recommendations in seconds, not hours of research.',
    },
    {
      icon: iconTarget,
      title: 'Goal-Focused',
      description:
        'Whether weight loss, muscle gain, or maintenance—we adapt to you.',
    },
    {
      icon: iconCurrency,
      title: 'Budget Aware',
      description: 'Specify your budget and get meals that fit your wallet.',
    },
    {
      icon: iconClock,
      title: 'Time Conscious',
      description:
        'Quick meals for busy days, or leisurely cooking when you have time.',
    },
    {
      icon: iconShield,
      title: 'Privacy First',
      description: 'No accounts, no tracking. Your data stays on your device.',
    },
    {
      icon: iconSparkle,
      title: 'Always Learning',
      description:
        'Our AI improves with every interaction to serve you better.',
    },
  ];

  useHead({
    title: 'MealPilot — AI Meal Planning',
    meta: [
      {
        name: 'description',
        content:
          'Get personalized meal recommendations powered by AI. Plan smarter, eat better.',
      },
    ],
  });
</script>
