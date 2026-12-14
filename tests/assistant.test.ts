import { describe, expect, it } from 'vitest';
import { RECIPES_BY_ID } from '~~/data/recipes';
import { answer, parseIntent } from '~/utils/assistant';
import { DEFAULT_PROFILE } from '~/utils/profile';
import type { Profile } from '~/types/app';

const profile = (over: Partial<Profile> = {}): Profile => ({ ...DEFAULT_PROFILE, ...over });

describe('parseIntent', () => {
  it('extracts meal, time and sort from natural language', () => {
    const i = parseIntent('High-protein dinners under 30 minutes');
    expect(i.meal).toBe('dinner');
    expect(i.maxMinutes).toBe(30);
    expect(i.sort).toBe('protein');
  });

  it('detects diet, allergies, cuisine and budget', () => {
    const i = parseIntent('cheap vegan gluten-free italian lunch');
    expect(i.diet).toBe('vegan');
    expect(i.avoid).toContain('gluten');
    expect(i.cuisine).toBe('italian');
    expect(i.meal).toBe('lunch');
    expect(i.sort).toBe('cost');
  });

  it('detects weekly planning and grocery intents', () => {
    expect(parseIntent('Plan my meals for the week').wantsWeek).toBe(true);
    expect(parseIntent('what should I buy this week?').wantsGroceries).toBe(true);
  });
});

describe('answer', () => {
  it('returns only recipes that satisfy the request', () => {
    const res = answer('High-protein dinners under 30 minutes', profile());
    expect(res.type).toBe('recommendations');
    expect(res.recipeIds!.length).toBeGreaterThan(0);
    for (const id of res.recipeIds!) {
      const r = RECIPES_BY_ID[id]!;
      expect(r.meal).toBe('dinner');
      expect(r.minutes).toBeLessThanOrEqual(30);
    }
  });

  it('never relaxes diet or allergies, even when nothing matches exactly', () => {
    const p = profile({ diet: 'vegan', avoid: ['soy', 'gluten', 'nuts'] });
    const res = answer('quick chicken dinner under 5 minutes', p);
    for (const id of res.recipeIds ?? []) {
      const r = RECIPES_BY_ID[id]!;
      expect(r.diet).toBe('vegan');
      expect(r.allergens.some((a) => p.avoid.includes(a))).toBe(false);
    }
  });

  it('answers a weekly-plan request with a generate action', () => {
    const res = answer('Plan my meals for the week', profile());
    expect(res.type).toBe('week_plan');
    expect(res.action?.type).toBe('generate_week');
  });

  it('explains nutrition topics and attaches example recipes', () => {
    const res = answer('How much protein do I need?', profile());
    expect(res.type).toBe('explainer');
    expect(res.explanation).toBeTruthy();
    expect(res.recipeIds?.length).toBeGreaterThan(0);
  });

  it('falls back gracefully on vague input', () => {
    const res = answer('asdf qwerty', profile());
    expect(res.type).toBe('recommendations');
    expect(res.recipeIds!.length).toBeGreaterThan(0);
  });
});
