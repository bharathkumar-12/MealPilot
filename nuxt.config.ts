// https://nuxt.com/docs/api/configuration/nuxt-config
import tailwindcss from '@tailwindcss/vite';

const title = 'MealPilot';
const description =
  'Plan a week of meals around your goals, get a shopping list sorted by aisle, and ask an AI assistant for ideas. Runs entirely in your browser.';

export default defineNuxtConfig({
  compatibilityDate: '2025-05-15',
  devtools: { enabled: false },
  css: ['~/assets/css/main.css'],
  vite: {
    plugins: [tailwindcss()],
  },
  typescript: {
    strict: true,
  },
  runtimeConfig: {
    // Server-only. Set OPENAI_API_KEY (or NUXT_OPENAI_API_KEY) in the environment.
    openaiApiKey: '',
  },
  routeRules: {
    // Old routes from the first version of the app.
    '/chat': { redirect: '/assistant' },
    '/history': { redirect: '/assistant' },
  },
  app: {
    head: {
      htmlAttrs: { lang: 'en' },
      titleTemplate: `%s · ${title}`,
      title: 'Plan the week, shop once',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: description },
        { name: 'theme-color', content: '#fbf8f2' },
        { property: 'og:title', content: `${title} · Plan the week, shop once` },
        { property: 'og:description', content: description },
        { property: 'og:type', content: 'website' },
        { name: 'twitter:card', content: 'summary' },
      ],
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600&family=Instrument+Sans:wght@400;500;600;700&display=swap',
        },
      ],
    },
  },
});
