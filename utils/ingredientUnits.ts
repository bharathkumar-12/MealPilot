import { INGREDIENTS, type IngredientName } from '~~/data/ingredients';

/** name → unit lookup, used by templates that format ingredient quantities. */
export const INGREDIENT_UNITS = Object.fromEntries(
  Object.entries(INGREDIENTS).map(([name, info]) => [name, info.unit]),
) as Record<IngredientName, (typeof INGREDIENTS)[IngredientName]['unit']>;
