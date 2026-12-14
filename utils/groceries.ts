import { AISLE_ORDER, INGREDIENTS, type Aisle, type IngredientInfo } from '~~/data/ingredients';
import { RECIPES_BY_ID } from '~~/data/recipes';
import type { GroceryItem, WeekPlan } from '~/types/app';
import { SLOTS, portionOf } from './planner';

/**
 * Merge every ingredient across the planned week, scaled by household size.
 * Units are consistent per ingredient (see data/ingredients.ts), so merging
 * is a plain sum.
 */
export function buildGroceryList(plan: WeekPlan, household: number): GroceryItem[] {
  const merged = new Map<string, GroceryItem>();

  plan.days.forEach((day, dayIndex) => {
    for (const slot of SLOTS) {
      const recipe = day[slot] ? RECIPES_BY_ID[day[slot]!] : undefined;
      if (!recipe) continue;
      const scale = household * portionOf(plan, dayIndex, slot);
      for (const { name, qty } of recipe.ingredients) {
        const info: IngredientInfo = INGREDIENTS[name];
        const existing = merged.get(name);
        if (existing) {
          existing.qty += qty * scale;
          if (!existing.usedIn.includes(recipe.name)) existing.usedIn.push(recipe.name);
        } else {
          merged.set(name, {
            key: name,
            name,
            qty: qty * scale,
            unit: info.unit,
            aisle: info.aisle,
            usedIn: [recipe.name],
          });
        }
      }
    }
  });

  return [...merged.values()].sort((a, b) => a.name.localeCompare(b.name));
}

export function groupByAisle(items: GroceryItem[]): { aisle: Aisle; items: GroceryItem[] }[] {
  return AISLE_ORDER.map((aisle) => ({
    aisle,
    items: items.filter((i) => i.aisle === aisle),
  })).filter((g) => g.items.length);
}

/** Human-friendly shopping quantity (rounds up; you can't buy 0.4 of a lemon). */
export function formatQty(qty: number, unit: GroceryItem['unit']): string {
  switch (unit) {
    case 'g': {
      const rounded = Math.ceil(qty / 5) * 5;
      return rounded >= 1000 ? `${trim(rounded / 1000)} kg` : `${rounded} g`;
    }
    case 'ml': {
      const rounded = Math.ceil(qty / 10) * 10;
      return rounded >= 1000 ? `${trim(rounded / 1000)} L` : `${rounded} ml`;
    }
    case 'pc':
      return `${Math.ceil(qty - 1e-9)}`;
    case 'tbsp':
    case 'tsp':
      return `${trim(Math.ceil(qty * 2 - 1e-9) / 2)} ${unit}`;
  }
}

const trim = (n: number) => String(Math.round(n * 100) / 100);

export function groceriesAsText(items: GroceryItem[]): string {
  return groupByAisle(items)
    .map(
      (g) =>
        `${AISLE_LABELS_PLAIN[g.aisle]}\n` +
        g.items.map((i) => `  - ${titleCase(i.name)} (${formatQty(i.qty, i.unit)})`).join('\n'),
    )
    .join('\n\n');
}

const AISLE_LABELS_PLAIN: Record<Aisle, string> = {
  produce: 'PRODUCE',
  protein: 'MEAT, FISH & EGGS',
  dairy: 'DAIRY & ALTERNATIVES',
  grains: 'GRAINS & BAKERY',
  pantry: 'PANTRY',
  staples: 'STAPLES TO CHECK',
};

export const titleCase = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
