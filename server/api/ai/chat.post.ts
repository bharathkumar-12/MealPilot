import OpenAI from 'openai';
import { RECIPES, RECIPES_BY_ID } from '~~/data/recipes';
import { answer } from '~~/utils/assistant';
import { DEFAULT_PROFILE, clampKcal, proteinTarget } from '~~/utils/profile';
import type { AIResponse, Profile } from '~~/types/app';

/**
 * POST /api/ai/chat
 *
 * - With OPENAI_API_KEY set: the model answers, grounded in the recipe catalog
 *   (it may only recommend recipe IDs we give it).
 * - Without a key, or if the call fails: the offline assistant answers from the
 *   same catalog, so the app is fully usable with zero setup.
 *
 * The key is read on the server at request time and never reaches the browser.
 */

const MAX_MESSAGES = 10;
const MAX_CONTENT = 500;
const RATE_LIMIT = 20; // requests
const RATE_WINDOW_MS = 60_000;

const hits = new Map<string, number[]>();

function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < RATE_WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > RATE_LIMIT;
}

interface ChatBody {
  messages?: { role?: string; content?: string }[];
  profile?: Partial<Profile>;
}

function sanitizeProfile(input: Partial<Profile> | undefined): Profile {
  const p = { ...DEFAULT_PROFILE, ...(input ?? {}) };
  const diets = ['omnivore', 'pescatarian', 'vegetarian', 'vegan'] as const;
  const goals = ['lose', 'maintain', 'gain'] as const;
  const allergens = ['gluten', 'dairy', 'eggs', 'nuts', 'soy', 'fish', 'shellfish', 'sesame'];
  return {
    ...DEFAULT_PROFILE,
    goal: goals.includes(p.goal as never) ? p.goal : 'maintain',
    diet: diets.includes(p.diet as never) ? p.diet : 'omnivore',
    avoid: Array.isArray(p.avoid) ? p.avoid.filter((a) => allergens.includes(a)) : [],
    kcal: clampKcal(Number(p.kcal) || DEFAULT_PROFILE.kcal),
    household: Math.min(8, Math.max(1, Math.round(Number(p.household) || 1))),
    maxMinutes: Math.min(120, Math.max(5, Math.round(Number(p.maxMinutes) || 45))),
    onboarded: true,
  };
}

export default defineEventHandler(async (event) => {
  const ip = getRequestIP(event, { xForwardedFor: true }) ?? 'unknown';
  if (rateLimited(ip)) {
    throw createError({ statusCode: 429, statusMessage: 'Too many requests' });
  }

  const body = await readBody<ChatBody>(event);
  const messages = (body?.messages ?? [])
    .filter((m) => (m.role === 'user' || m.role === 'assistant') && typeof m.content === 'string')
    .slice(-MAX_MESSAGES)
    .map((m) => ({ role: m.role as 'user' | 'assistant', content: m.content!.slice(0, MAX_CONTENT) }));

  const last = messages[messages.length - 1];
  if (!last || last.role !== 'user' || !last.content.trim()) {
    throw createError({ statusCode: 400, statusMessage: 'A user message is required' });
  }

  const profile = sanitizeProfile(body?.profile);
  const apiKey = process.env.OPENAI_API_KEY || useRuntimeConfig(event).openaiApiKey;

  if (apiKey && !apiKey.startsWith('sk-your')) {
    try {
      const response = await askOpenAI(apiKey, messages, profile);
      return { response, source: 'openai' as const };
    } catch (err) {
      console.error('[mealpilot] OpenAI request failed, using offline assistant:', (err as Error).message);
    }
  }

  return { response: answer(last.content, profile), source: 'offline' as const };
});

// ───────────── OpenAI ─────────────

const catalogForPrompt = RECIPES.map(
  (r) =>
    `${r.id} | ${r.name} | ${r.meal} | ${r.kcal}kcal P${r.protein} C${r.carbs} F${r.fat} | ${r.minutes}min | $${r.cost.toFixed(2)} | ${r.diet} | allergens: ${r.allergens.join(',') || 'none'} | ${r.tags.join(',')}`,
).join('\n');

function systemPrompt(profile: Profile) {
  return `You are Pilot, the meal-planning assistant inside MealPilot.

You can ONLY recommend recipes from this catalog (id | name | meal | macros | time | cost | diet | allergens | tags):
${catalogForPrompt}

User profile: goal=${profile.goal}, diet=${profile.diet}, daily calories=${profile.kcal}, protein target=${proteinTarget(profile)}g, avoid allergens=${profile.avoid.join(', ') || 'none'}, max cook time=${profile.maxMinutes} min.
NEVER recommend a recipe that violates the user's diet, allergens or cook-time limit.

Reply with a single JSON object, no prose outside it:
{
  "type": "recommendations" | "week_plan" | "explainer" | "conversation",
  "title": string (max 60 chars),
  "summary": string (1-2 sentences),
  "recipeIds": string[] (0-5 ids copied exactly from the catalog),
  "explanation": string (optional, why you chose these),
  "followUp": string[] (up to 3 short suggested questions),
  "action": { "type": "generate_week", "label": "Generate my week" } (only if the user asks for a weekly plan)
}
Be concise and practical. You are not a doctor; for medical conditions suggest consulting a professional.`;
}

async function askOpenAI(
  apiKey: string,
  messages: { role: 'user' | 'assistant'; content: string }[],
  profile: Profile,
): Promise<AIResponse> {
  const openai = new OpenAI({ apiKey, timeout: 20_000, maxRetries: 1 });
  const completion = await openai.chat.completions.create({
    model: process.env.OPENAI_MODEL || 'gpt-4o-mini',
    temperature: 0.5,
    max_tokens: 700,
    response_format: { type: 'json_object' },
    messages: [{ role: 'system', content: systemPrompt(profile) }, ...messages],
  });

  const raw = completion.choices[0]?.message?.content ?? '';
  const data = JSON.parse(raw) as Partial<AIResponse>;
  if (typeof data.summary !== 'string' || !data.summary.trim()) {
    throw new Error('Model returned an unusable response');
  }

  // Never trust model output: keep only real, profile-safe recipe IDs.
  const recipeIds = (Array.isArray(data.recipeIds) ? data.recipeIds : [])
    .filter((id): id is string => typeof id === 'string' && id in RECIPES_BY_ID)
    .slice(0, 5);

  const types: AIResponse['type'][] = ['recommendations', 'week_plan', 'explainer', 'conversation'];
  const action =
    data.action?.type === 'generate_week'
      ? { type: 'generate_week' as const, label: 'Generate my week' }
      : undefined;

  return {
    type: types.includes(data.type as AIResponse['type']) ? (data.type as AIResponse['type']) : 'conversation',
    title: String(data.title ?? 'Pilot').slice(0, 80),
    summary: data.summary.slice(0, 600),
    recipeIds,
    explanation: typeof data.explanation === 'string' ? data.explanation.slice(0, 600) : undefined,
    followUp: Array.isArray(data.followUp)
      ? data.followUp.filter((f): f is string => typeof f === 'string').slice(0, 3)
      : undefined,
    action,
  };
}
