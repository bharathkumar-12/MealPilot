# MealPilot

An AI-powered meal planning UI that generates personalized plans with a clean, responsive experience.
Built as a portfolio-grade showcase of modern frontend structure, usability, and smooth interaction flow.

## Live Demo & Preview

- Live demo: _Add link here_
- Preview: _Add a GIF or short video here_

## Key Features

- **Personalized meal planning** based on diet goals and preferences
- **Responsive UI** optimized for desktop and mobile
- **Clear interaction flow** with focused forms and guided steps
- **Performance-friendly UI** with lightweight client rendering

## Tech Stack

- **Framework:** Nuxt 3 (Vue 3)
- **Backend:** Nitro server routes
- **Auth/Services:** Firebase (client plugin)
- **Tooling:** Vite (Nuxt build), TypeScript

## Project Structure

- app.vue / layouts: global layout and app shell
- pages: core routes (home, features, auth, contact)
- composables: reusable auth and UI logic
- plugins: client integrations (Firebase)
- server/api: meal plan generation + email endpoints
- assets: global styles and theme tokens

## Getting Started

### Prerequisites

- Node.js 18+ (recommended)
- npm / pnpm / yarn / bun

### Install

```bash
npm install
```

### Run locally

```bash
npm run dev
```

Open http://localhost:3000 in your browser.

## Design & UX Decisions

- **Guided flow:** Inputs are grouped and labeled to reduce friction.
- **Readable layout:** Consistent spacing and typography improve scanability.
- **Responsive-first:** Layouts are optimized for mobile and scale up cleanly.
- **Performance:** UI avoids heavy client work for fast interactions.

## Known Limitations

- Demo data and API responses may be stubbed without external keys.
- Email delivery requires valid server configuration.

## Future Improvements

- Add richer nutrition analytics and macro breakdowns
- Improve onboarding with saved preferences
- Add accessibility pass for keyboard and screen readers
