# MealPilot

**Plan the week. Shop once. Eat well.**

MealPilot builds a balanced week of meals around your calories, protein and dietary needs, turns it into a single shopping list sorted by aisle, and includes an assistant that answers from the same recipe catalog. It runs entirely in the browser: no account, no database.

![MealPilot weekly planner](docs/screenshots/planner.png)

## Features

| | |
|---|---|
| **Weekly planner** | Generates 28 meals (breakfast, lunch, dinner, snack × 7 days) and sizes portions in quarter-servings so every day lands within a couple of percent of your calorie target (the tests guarantee under 6%). Swap, lock, resize or remove any meal, or reshuffle the week and keep what you locked. |
| **Profile-aware** | Goal, eating style (vegan → anything), allergens, calories, household size and max cook time. Diet and allergies are hard constraints: they are never relaxed, not even for a locked meal. |
| **Recipe library** | 32 recipes with macros, per-serving cost, ingredients and method. Search by name, cuisine or ingredient; filter by meal and tags; save favorites. |
| **Smart shopping list** | Ingredients merged across recipes, scaled to household and portions, grouped by aisle, with tick-off progress, your own extra items, copy and print. |
| **Assistant ("Pilot")** | Understands meal type, diet, time, budget, cuisine, ingredients and nutrition questions. Answers are recipe cards you can add to the plan, with a "Why these?" explanation. |
| **Local-first** | Profile, plan, favorites, list and history persist in `localStorage`. |

<p>
  <img src="docs/screenshots/recipe.png" width="49%" alt="Recipe detail with add-to-plan" />
  <img src="docs/screenshots/groceries.png" width="49%" alt="Shopping list grouped by aisle" />
</p>
<p>
  <img src="docs/screenshots/assistant.png" width="49%" alt="Assistant answering a question with recipe cards" />
  <img src="docs/screenshots/mobile-planner.png" width="22%" alt="Mobile planner" />
</p>

## The assistant

Pilot is grounded in the recipe catalog, so it can't recommend something the app can't plan or shop for.

- **No API key (default):** an offline engine parses the request (meal, diet, time, budget, cuisine, ingredient, protein/light/cheap intent), filters and ranks the catalog, relaxes soft constraints if nothing matches, and explains its reasoning. Diet and allergies are never relaxed.
- **With `OPENAI_API_KEY`:** the server sends the catalog and your profile to the model and asks for JSON. Returned recipe IDs are validated against the catalog; if the call fails or returns something unusable, the offline engine answers instead.

The key is read on the server at request time and never reaches the client bundle. The API route validates input, caps message length and rate-limits per IP (20 requests/minute).

> Chat messages are only sent to OpenAI if you configure a key. Plans and profiles never leave the browser.

## Tech stack

Nuxt 3 · Vue 3 (Composition API, `<script setup>`) · TypeScript (strict) · Tailwind CSS 4 · Nitro server route · Vitest · OpenAI SDK (optional)

## Getting started

```bash
npm install
npm run dev          # http://localhost:3000
```

Optional: copy `.env.example` to `.env` and add an `OPENAI_API_KEY`.

| Script | What it does |
|---|---|
| `npm run dev` | Development server |
| `npm run build` / `node .output/server/index.mjs` | Production build and server |
| `npm test` | Unit tests (planner, groceries, assistant, catalog integrity) |
| `npm run typecheck` | `vue-tsc` over the whole project |

## How it's built

```
data/         Recipe + ingredient catalog (single source of truth for units and aisles)
utils/        Pure, framework-free logic: planner, groceries, assistant, profile math
composables/  App state (useState) and actions: usePlanner, useGroceries, useAssistant…
plugins/      persist.client.ts mirrors state to localStorage after hydration
components/   BaseDialog (native <dialog>), PlannerDay, RecipeCard, ProfileDialog…
pages/        index, planner, recipes, groceries, assistant
server/api/   POST /api/ai/chat
tests/        Vitest suites
```

Decisions worth knowing:

- **Pure core, thin UI.** All planning, scaling and assistant logic lives in `utils/` with no Nuxt imports, so it is unit-tested directly and reused by the server route.
- **Planner algorithm.** Recipes are scored per slot (closeness to the slot's calorie share, protein density, variety, favorites) and picked from the top three with a seeded PRNG. Each day is then portioned: a shared factor, a quarter-serving refinement pass, and, when even maximum portions can't reach the target, an upgrade to a larger recipe.
- **Backend-ready.** State is `useState` plus one persistence plugin. To add a real backend, replace the plugin with API calls; pages and components don't change.
- **Hydration-safe persistence.** localStorage is read only after the first page finishes hydrating (`app:suspense:resolve`), so server and client markup always match.
- **Accessibility.** Native `<dialog>` (focus trap, Esc, focus restore), visible focus rings, `aria-pressed` toggles, live regions, skip link, `prefers-reduced-motion` support. Pages pass an automated axe audit (WCAG 2.1 AA).
- **Responsive.** Seven-column week on large screens, day tabs on tablet/phone, bottom tab bar and bottom-sheet dialogs on mobile.

## Testing

`npm test` runs 26 unit tests, including a property-style check that every generated day lands within 6% of the calorie target across five targets × 25 seeds, and that diet, allergies and cook-time limits are never violated. The user flows (generate, lock, swap, portion, persistence, grocery list, assistant, profile) were also verified end-to-end in a real browser against the production build.

## Deployment

It is a standard Nuxt/Nitro app. On Netlify or Vercel the preset is detected automatically; elsewhere, `npm run build` then `node .output/server/index.mjs`. Set `OPENAI_API_KEY` in the host's environment to enable the model-backed assistant.

## Limitations

- Nutrition values and costs are estimates for planning, not medical or dietetic advice.
- The catalog is small by design (32 recipes), and very restrictive profiles will see repeats.
- Data is per-browser; there is no sync between devices.
