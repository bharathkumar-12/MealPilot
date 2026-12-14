import { RECIPES, type Allergen, type Diet, type MealType, type Recipe } from '~~/data/recipes';
import type { AIResponse, Insight, Profile } from '~/types/app';
import { dietAllows, proteinTarget } from './profile';

/**
 * Offline assistant. It understands a practical set of intents, searches the
 * real recipe catalog and explains its reasoning. The server uses it when no
 * OpenAI key is configured (or when the API call fails), so every answer is
 * grounded in recipes the app can actually plan and shop for.
 */

type Sort = 'relevance' | 'protein' | 'light' | 'cost' | 'time';

export interface Intent {
  meal?: MealType;
  diet?: Diet;
  maxMinutes?: number;
  maxCost?: number;
  sort: Sort;
  avoid: Allergen[];
  tags: string[];
  cuisine?: string;
  keywords: string[];
  wantsWeek: boolean;
  wantsGroceries: boolean;
  explainer?: ExplainerTopic;
}

const CUISINES = [...new Set(RECIPES.map((r) => r.cuisine.toLowerCase()))];

const KEYWORDS = [
  'chicken', 'beef', 'turkey', 'salmon', 'cod', 'shrimp', 'tuna', 'tofu', 'egg',
  'yogurt', 'oat', 'quinoa', 'rice', 'pasta', 'noodle', 'lentil', 'chickpea',
  'bean', 'avocado', 'banana', 'spinach', 'broccoli', 'mushroom', 'potato',
  'tomato', 'curry', 'soup', 'salad', 'bowl', 'wrap', 'smoothie',
];

const ALLERGEN_PATTERNS: [RegExp, Allergen][] = [
  [/gluten[- ]?free/, 'gluten'],
  [/dairy[- ]?free|lactose/, 'dairy'],
  [/nut[- ]?free/, 'nuts'],
  [/egg[- ]?free/, 'eggs'],
  [/soy[- ]?free/, 'soy'],
  [/shellfish[- ]?free/, 'shellfish'],
  [/sesame[- ]?free/, 'sesame'],
];

export function parseIntent(raw: string): Intent {
  const q = raw.toLowerCase();
  const intent: Intent = {
    sort: 'relevance',
    avoid: [],
    tags: [],
    keywords: [],
    wantsWeek: false,
    wantsGroceries: false,
  };

  if (/\b(breakfasts?|brunch|morning)\b/.test(q)) intent.meal = 'breakfast';
  else if (/\blunch(es)?\b/.test(q)) intent.meal = 'lunch';
  else if (/\b(dinners?|suppers?|tonight|evening)\b/.test(q)) intent.meal = 'dinner';
  else if (/\b(snacks?|nibbles?)\b/.test(q)) intent.meal = 'snack';

  if (/\bvegan\b|plant[- ]based/.test(q)) intent.diet = 'vegan';
  else if (/\bvegetarian\b|\bveggie\b/.test(q)) intent.diet = 'vegetarian';
  else if (/\bpescatarian\b/.test(q)) intent.diet = 'pescatarian';

  for (const [pattern, allergen] of ALLERGEN_PATTERNS) {
    if (pattern.test(q)) intent.avoid.push(allergen);
  }

  const minutes =
    q.match(/(?:under|within|less than|below|<)\s*(\d{1,3})\s*(?:min|mins|minutes)/) ??
    q.match(/(\d{1,3})[- ]?(?:min|mins|minute)\b/);
  if (minutes) intent.maxMinutes = Number(minutes[1]);
  else if (/\b(quick|fast|speedy|in a hurry|busy)\b/.test(q)) intent.maxMinutes = 20;

  const dollars = q.match(/(?:under|below|less than|<)\s*\$\s*(\d+(?:\.\d+)?)/);
  if (dollars) intent.maxCost = Number(dollars[1]);
  if (/\b(budget|cheap|affordable|inexpensive|low[- ]cost|save money)\b/.test(q)) {
    intent.maxCost ??= 3;
    intent.sort = 'cost';
  }

  if (/\b(protein|muscle|gym|bulk|gains|lean)\b/.test(q)) intent.sort = 'protein';
  if (/low[- ]cal|\blight(er)?\b|weight loss|lose weight|cutting|deficit/.test(q)) {
    intent.sort = 'light';
  }
  if (intent.maxMinutes !== undefined && intent.sort === 'relevance') intent.sort = 'time';

  if (/meal[- ]?prep|batch|freezer|make[- ]ahead/.test(q)) intent.tags.push('meal-prep');
  if (/\bfiber\b|\bfibre\b/.test(q) && !/^(what|why|how)/.test(q)) intent.tags.push('fiber');

  intent.cuisine = CUISINES.find((c) => q.includes(c));
  intent.keywords = KEYWORDS.filter((k) => q.includes(k));

  intent.wantsWeek =
    /(plan|schedule|map out|prep).{0,25}(week|7 days|seven days)|weekly (meal )?plan|meal plan for the week|whole week/.test(q);
  intent.wantsGroceries = /\b(grocery|groceries|shopping list|what (do i|should i) buy)\b/.test(q);

  const asksQuestion = /^(what|why|how|explain|tell me|is |are |does |do |should |can )|\btips?\b/.test(q);
  if (asksQuestion) intent.explainer = matchExplainer(q);

  return intent;
}

// ───────────── Explainers ─────────────

type ExplainerTopic = 'protein' | 'fiber' | 'calories' | 'meal-prep' | 'macros';

interface Explainer {
  title: string;
  summary: string;
  explanation: string;
  followUp: string[];
  recipePicks: () => Recipe[];
}

const EXPLAINERS: Record<ExplainerTopic, Explainer> = {
  protein: {
    title: 'How much protein do you need?',
    summary:
      'Most adults do well on roughly 1.2–1.6 g of protein per kg of body weight, and a little more when training hard or eating in a calorie deficit.',
    explanation:
      'Spreading protein across the day (20–40 g per meal) tends to work better than one big serving. Eggs, Greek yogurt, fish, poultry, tofu, lentils and edamame all pull their weight. MealPilot sets your daily protein target from your goal and calorie level, and shows it next to every planned day.',
    followUp: ['Show me high-protein dinners', 'Quick high-protein breakfast ideas', 'Plan my meals for the week'],
    recipePicks: () => topBy(RECIPES, 'protein', 3),
  },
  fiber: {
    title: 'Why fiber matters',
    summary:
      'Fiber supports digestion, steadies blood sugar and keeps you full for longer. Most people eat well under the recommended 25–35 g a day.',
    explanation:
      'Legumes, oats, whole grains, vegetables and fruit are the easiest wins. Increase fiber gradually and drink water alongside it. Lentil soup, chana masala and overnight oats in the catalog are all high-fiber options.',
    followUp: ['Budget-friendly plant-based meals', 'Show me vegan dinners', 'Meal prep ideas'],
    recipePicks: () => RECIPES.filter((r) => r.tags.includes('fiber')).slice(0, 3),
  },
  calories: {
    title: 'Calories, deficits and surpluses',
    summary:
      'Weight changes when you consistently eat below or above what your body uses. A modest gap of ~300–500 kcal/day is easier to sustain than a crash diet.',
    explanation:
      'MealPilot estimates your needs with the Mifflin–St Jeor equation, then adjusts for your goal (about −450 kcal to lose, +300 to gain). It is a starting point, not medical advice. Track how you feel and your weight trend for 2–3 weeks and adjust.',
    followUp: ['Low-calorie dinners', 'High-protein meals for weight loss', 'Plan my meals for the week'],
    recipePicks: () => topBy(RECIPES.filter((r) => r.meal !== 'snack'), 'light', 3),
  },
  'meal-prep': {
    title: 'Meal prep that actually works',
    summary:
      'Cook components, not whole meals: a grain, a protein, a sauce and two vegetables give you flexible combinations all week.',
    explanation:
      'Pick recipes that reheat well (chili, curries, lentil dishes, grain bowls). Cool food quickly, store it in shallow containers and eat refrigerated dishes within 3–4 days; freeze the rest. The planner marks meal-prep friendly recipes with a tag.',
    followUp: ['Show me meal prep lunches', 'Budget meal prep suggestions', 'Plan my meals for the week'],
    recipePicks: () => RECIPES.filter((r) => r.tags.includes('meal-prep')).slice(0, 3),
  },
  macros: {
    title: 'Understanding macros',
    summary:
      'Macros are protein, carbohydrates and fat. Together they make up your calories: 4 kcal per gram of protein or carbs and 9 per gram of fat.',
    explanation:
      'There is no single perfect split. A common starting point is 25–30% protein, 40–50% carbs and 25–30% fat, which is roughly how the planner balances each day. Whole, minimally processed foods make hitting targets far easier.',
    followUp: ['High-protein lunches', 'Light dinners', 'Plan my meals for the week'],
    recipePicks: () => RECIPES.filter((r) => r.meal === 'dinner').slice(0, 3),
  },
};

function matchExplainer(q: string): ExplainerTopic | undefined {
  if (/protein/.test(q) && /(how much|need|enough|why|what)/.test(q)) return 'protein';
  if (/fib(er|re)/.test(q)) return 'fiber';
  if (/calorie|deficit|surplus|lose weight|weight loss/.test(q) && /(how|what|why|explain)/.test(q)) {
    return 'calories';
  }
  if (/meal[- ]?prep/.test(q) && /(tip|how|work)/.test(q)) return 'meal-prep';
  if (/\bmacros?\b/.test(q)) return 'macros';
  return undefined;
}

// ───────────── Ranking ─────────────

function topBy(list: Recipe[], sort: Sort, n: number): Recipe[] {
  return [...list].sort(comparator(sort)).slice(0, n);
}

function comparator(sort: Sort): (a: Recipe, b: Recipe) => number {
  switch (sort) {
    case 'protein':
      return (a, b) => b.protein / b.kcal - a.protein / a.kcal;
    case 'light':
      return (a, b) => a.kcal - b.kcal;
    case 'cost':
      return (a, b) => a.cost - b.cost;
    case 'time':
      return (a, b) => a.minutes - b.minutes || b.protein - a.protein;
    default:
      return (a, b) => b.protein / b.kcal - a.protein / a.kcal;
  }
}

const DIET_STRICTNESS: Record<Diet, number> = { vegan: 0, vegetarian: 1, pescatarian: 2, omnivore: 3 };
const stricter = (a: Diet, b?: Diet): Diet =>
  b && DIET_STRICTNESS[b] < DIET_STRICTNESS[a] ? b : a;

interface Filters {
  meal?: MealType;
  diet: Diet;
  avoid: Allergen[];
  maxMinutes: number;
  maxCost?: number;
  tags: string[];
  cuisine?: string;
  keywords: string[];
}

function applyFilters(f: Filters): Recipe[] {
  return RECIPES.filter((r) => {
    if (f.meal && r.meal !== f.meal) return false;
    if (!dietAllows(f.diet, r.diet)) return false;
    if (r.allergens.some((a) => f.avoid.includes(a))) return false;
    if (r.minutes > f.maxMinutes) return false;
    if (f.maxCost !== undefined && r.cost > f.maxCost) return false;
    if (f.tags.length && !f.tags.every((t) => r.tags.includes(t))) return false;
    if (f.cuisine && r.cuisine.toLowerCase() !== f.cuisine) return false;
    if (f.keywords.length) {
      const haystack = `${r.name.toLowerCase()} ${r.ingredients.map((i) => i.name).join(' ')}`;
      if (!f.keywords.some((k) => haystack.includes(k))) return false;
    }
    return true;
  });
}

/** Drop the softest constraints first; diet and allergens are never relaxed. */
function searchWithRelaxation(filters: Filters): { results: Recipe[]; relaxed: boolean } {
  const steps: ((f: Filters) => Filters)[] = [
    (f) => f,
    (f) => ({ ...f, maxCost: undefined }),
    (f) => ({ ...f, maxCost: undefined, tags: [] }),
    (f) => ({ ...f, maxCost: undefined, tags: [], cuisine: undefined }),
    (f) => ({ ...f, maxCost: undefined, tags: [], cuisine: undefined, keywords: [] }),
    (f) => ({ ...f, maxCost: undefined, tags: [], cuisine: undefined, keywords: [], maxMinutes: 999 }),
  ];
  for (let i = 0; i < steps.length; i++) {
    const results = applyFilters(steps[i]!(filters));
    if (results.length) return { results, relaxed: i > 0 };
  }
  return { results: [], relaxed: true };
}

function buildInsights(recipes: Recipe[]): Insight[] {
  if (!recipes.length) return [];
  const avg = (fn: (r: Recipe) => number) => recipes.reduce((s, r) => s + fn(r), 0) / recipes.length;
  const protein = avg((r) => r.protein);
  const kcal = avg((r) => r.kcal);
  const minutes = avg((r) => r.minutes);
  const cost = avg((r) => r.cost);
  return [
    { label: 'Avg. protein', value: `${Math.round(protein)} g`, trend: protein >= 25 ? 'up' : 'neutral' },
    { label: 'Avg. calories', value: `${Math.round(kcal)} kcal`, trend: 'neutral' },
    { label: 'Avg. cook time', value: `${Math.round(minutes)} min`, trend: minutes <= 15 ? 'down' : 'neutral' },
    { label: 'Avg. cost', value: `$${cost.toFixed(2)} / serving`, trend: cost <= 2.5 ? 'down' : 'neutral' },
  ];
}

const SORT_PHRASE: Record<Sort, string> = {
  relevance: '',
  protein: 'high-protein ',
  light: 'lighter ',
  cost: 'budget-friendly ',
  time: 'quick ',
};

function describe(intent: Intent, diet: Diet, count: number, relaxed: boolean): string {
  const meal = intent.meal ? `${intent.meal}${count === 1 ? '' : 's'}` : count === 1 ? 'meal' : 'meals';
  const bits: string[] = [];
  if (intent.maxMinutes && intent.maxMinutes < 900) bits.push(`under ${intent.maxMinutes} min`);
  if (intent.maxCost && !relaxed) bits.push(`under $${intent.maxCost} a serving`);
  if (intent.cuisine) bits.push(`${intent.cuisine} style`);
  const fit = diet === 'omnivore' ? '' : `, all ${diet}`;
  const avoid = intent.avoid.length ? `, ${intent.avoid.map((a) => `${a}-free`).join(' & ')}` : '';
  const lead = relaxed
    ? `I couldn't match every detail, so these are the closest ${SORT_PHRASE[intent.sort]}${meal}`
    : `Here ${count === 1 ? 'is' : 'are'} ${count} ${SORT_PHRASE[intent.sort]}${meal}`;
  return `${lead}${bits.length ? ' ' + bits.join(', ') : ''}${fit}${avoid}.`;
}

const FOLLOW_UPS: Record<string, string[]> = {
  noMeal: ['Show me dinner ideas', 'Quick high-protein breakfast ideas', 'Plan my meals for the week'],
  meal: ['Something under 20 minutes', 'Make it vegetarian', 'Plan my meals for the week'],
};

// ───────────── Entry point ─────────────

export function answer(query: string, profile: Profile): AIResponse {
  const intent = parseIntent(query);

  if (intent.wantsWeek) {
    const target = proteinTarget(profile);
    return {
      type: 'week_plan',
      title: 'Let’s build your week',
      summary: `I’ll plan breakfast, lunch, dinner and a snack for all seven days around ${profile.kcal.toLocaleString()} kcal and ~${target} g of protein a day, using only recipes that fit your ${profile.diet === 'omnivore' ? 'eating style' : profile.diet} profile.`,
      insights: [
        { label: 'Daily target', value: `${profile.kcal.toLocaleString()} kcal`, trend: 'neutral' },
        { label: 'Protein target', value: `${target} g`, trend: 'up' },
        { label: 'Max cook time', value: `${profile.maxMinutes} min`, trend: 'neutral' },
      ],
      explanation:
        'Each day is balanced toward your calorie target, repeats are avoided, and you can lock meals you love before regenerating.',
      action: { type: 'generate_week', label: 'Generate my week' },
      followUp: ['Budget meal prep suggestions', 'Show me high-protein dinners', 'What should I buy?'],
    };
  }

  if (intent.wantsGroceries) {
    return {
      type: 'conversation',
      title: 'Your shopping list',
      summary:
        'Once a week is planned, MealPilot totals every ingredient, scales it to your household and sorts it by aisle so you can shop in one pass.',
      action: { type: 'open_groceries', label: 'Open grocery list' },
      followUp: ['Plan my meals for the week', 'Budget meal prep suggestions'],
    };
  }

  if (intent.explainer) {
    const e = EXPLAINERS[intent.explainer];
    const picks = e.recipePicks();
    return {
      type: 'explainer',
      title: e.title,
      summary: e.summary,
      explanation: e.explanation,
      recipeIds: picks.map((r) => r.id),
      insights: buildInsights(picks),
      followUp: e.followUp,
    };
  }

  if (/^(hi|hello|hey|thanks|thank you)\b/.test(query.trim().toLowerCase())) {
    return {
      type: 'conversation',
      title: 'Hello!',
      summary:
        'I’m Pilot. I can suggest meals that fit your profile, build a whole week, or explain the nutrition behind it. What would you like to eat?',
      followUp: FOLLOW_UPS.noMeal,
    };
  }

  const diet = stricter(profile.diet, intent.diet);
  const filters: Filters = {
    meal: intent.meal,
    diet,
    avoid: [...new Set([...profile.avoid, ...intent.avoid])],
    maxMinutes: intent.maxMinutes ?? profile.maxMinutes,
    maxCost: intent.maxCost,
    tags: intent.tags,
    cuisine: intent.cuisine,
    keywords: intent.keywords,
  };

  const hasSignal =
    intent.meal || intent.diet || intent.maxMinutes || intent.maxCost || intent.cuisine ||
    intent.keywords.length || intent.tags.length || intent.avoid.length || intent.sort !== 'relevance';

  const { results, relaxed } = searchWithRelaxation(filters);
  if (!results.length) {
    return {
      type: 'conversation',
      title: 'Nothing matches your profile',
      summary:
        'Your diet, allergies and cook-time limit leave no matching recipes for that request. Try widening the cook time or removing an allergy filter in your profile.',
      followUp: FOLLOW_UPS.noMeal,
    };
  }

  const picks = [...results].sort(comparator(intent.sort)).slice(0, intent.meal ? 4 : 5);
  const lead = hasSignal
    ? describe(intent, diet, picks.length, relaxed)
    : `I wasn’t sure what you meant, so here are ${picks.length} high-protein ideas that fit your profile. Ask for a meal type, diet, cook time or ingredient to narrow it down.`;

  return {
    type: 'recommendations',
    title: intent.meal
      ? `${intent.meal.charAt(0).toUpperCase()}${intent.meal.slice(1)} ideas`
      : 'Picked for you',
    summary: lead,
    recipeIds: picks.map((r) => r.id),
    insights: buildInsights(picks),
    explanation: explain(intent, filters),
    followUp: intent.meal ? FOLLOW_UPS.meal : FOLLOW_UPS.noMeal,
  };
}

function explain(intent: Intent, f: Filters): string {
  const parts: string[] = [];
  const rank: Record<Sort, string> = {
    relevance: 'protein per calorie',
    protein: 'protein per calorie',
    light: 'lowest calories first',
    cost: 'lowest cost per serving first',
    time: 'shortest cook time first',
  };
  parts.push(`Ranked by ${rank[intent.sort]}.`);
  parts.push(
    f.diet === 'omnivore'
      ? 'No diet restrictions applied.'
      : `Limited to ${f.diet} recipes.`,
  );
  if (f.avoid.length) parts.push(`Excluded recipes containing ${f.avoid.join(', ')}.`);
  if (f.maxMinutes < 900) parts.push(`Cook time capped at ${f.maxMinutes} minutes.`);
  return parts.join(' ');
}

export const SUGGESTED_PROMPTS = [
  'High-protein dinners under 30 minutes',
  'Plan my meals for the week',
  'Budget vegetarian lunches',
  'Quick breakfast ideas',
  'How much protein do I need?',
  'Meal prep ideas I can freeze',
];
