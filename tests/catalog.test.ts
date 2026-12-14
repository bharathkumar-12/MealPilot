import { describe, expect, it } from 'vitest';
import { INGREDIENTS } from '~~/data/ingredients';
import { RECIPES } from '~~/data/recipes';

describe('recipe catalog integrity', () => {
  it('has unique ids and a spread of meal types', () => {
    const ids = RECIPES.map((r) => r.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const meal of ['breakfast', 'lunch', 'dinner', 'snack'] as const) {
      expect(RECIPES.filter((r) => r.meal === meal).length).toBeGreaterThanOrEqual(5);
    }
  });

  it('only references known ingredients and has usable steps', () => {
    for (const r of RECIPES) {
      expect(r.steps.length, r.id).toBeGreaterThan(0);
      expect(r.ingredients.length, r.id).toBeGreaterThan(0);
      for (const i of r.ingredients) {
        expect(INGREDIENTS[i.name], `${r.id} → ${i.name}`).toBeDefined();
        expect(i.qty).toBeGreaterThan(0);
      }
    }
  });

  it('keeps calories consistent with macros', () => {
    for (const r of RECIPES) {
      expect(r.kcal).toBe(Math.round(r.protein * 4 + r.carbs * 4 + r.fat * 9));
    }
  });

  it('never labels animal-product recipes as vegan or vegetarian', () => {
    const animal = ['chicken breast', 'lean ground beef', 'ground turkey', 'sliced turkey'];
    const fish = ['salmon fillet', 'cod fillet', 'shrimp', 'canned tuna', 'smoked salmon'];
    for (const r of RECIPES) {
      const names = r.ingredients.map((i) => i.name as string);
      if (r.diet !== 'omnivore') expect(names.some((n) => animal.includes(n)), r.id).toBe(false);
      if (r.diet === 'vegan' || r.diet === 'vegetarian') {
        expect(names.some((n) => fish.includes(n)), r.id).toBe(false);
      }
      if (r.diet === 'vegan') {
        expect(names.some((n) => ['eggs', 'greek yogurt', 'cottage cheese', 'feta', 'mozzarella', 'cream cheese'].includes(n)), r.id).toBe(false);
        expect(r.allergens.some((a) => ['dairy', 'eggs', 'fish', 'shellfish'].includes(a)), r.id).toBe(false);
      }
    }
  });
});
