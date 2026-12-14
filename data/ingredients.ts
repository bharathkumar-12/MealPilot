export type Aisle =
  | 'produce'
  | 'protein'
  | 'dairy'
  | 'grains'
  | 'pantry'
  | 'staples';

export type Unit = 'g' | 'ml' | 'pc' | 'tbsp' | 'tsp';

export interface IngredientInfo {
  unit: Unit;
  aisle: Aisle;
}

/**
 * Single source of truth for ingredient units and shopping aisles.
 * Recipes reference ingredients by name only, which keeps units consistent
 * and lets the grocery list merge quantities across recipes safely.
 */
export const INGREDIENTS = {
  // Produce
  spinach: { unit: 'g', aisle: 'produce' },
  arugula: { unit: 'g', aisle: 'produce' },
  lettuce: { unit: 'g', aisle: 'produce' },
  tomato: { unit: 'g', aisle: 'produce' },
  'cherry tomatoes': { unit: 'g', aisle: 'produce' },
  cucumber: { unit: 'g', aisle: 'produce' },
  'red onion': { unit: 'g', aisle: 'produce' },
  onion: { unit: 'g', aisle: 'produce' },
  'bell pepper': { unit: 'g', aisle: 'produce' },
  carrot: { unit: 'g', aisle: 'produce' },
  celery: { unit: 'g', aisle: 'produce' },
  broccoli: { unit: 'g', aisle: 'produce' },
  zucchini: { unit: 'g', aisle: 'produce' },
  mushrooms: { unit: 'g', aisle: 'produce' },
  'sweet potato': { unit: 'g', aisle: 'produce' },
  potatoes: { unit: 'g', aisle: 'produce' },
  'green beans': { unit: 'g', aisle: 'produce' },
  'snap peas': { unit: 'g', aisle: 'produce' },
  'sweetcorn': { unit: 'g', aisle: 'produce' },
  'green peas': { unit: 'g', aisle: 'produce' },
  edamame: { unit: 'g', aisle: 'produce' },
  scallions: { unit: 'g', aisle: 'produce' },
  ginger: { unit: 'g', aisle: 'produce' },
  'fresh herbs': { unit: 'g', aisle: 'produce' },
  'garlic clove': { unit: 'pc', aisle: 'produce' },
  lemon: { unit: 'pc', aisle: 'produce' },
  lime: { unit: 'pc', aisle: 'produce' },
  avocado: { unit: 'pc', aisle: 'produce' },
  banana: { unit: 'pc', aisle: 'produce' },
  apple: { unit: 'pc', aisle: 'produce' },
  'mixed berries': { unit: 'g', aisle: 'produce' },
  pineapple: { unit: 'g', aisle: 'produce' },
  grapes: { unit: 'g', aisle: 'produce' },

  // Protein
  'chicken breast': { unit: 'g', aisle: 'protein' },
  'lean ground beef': { unit: 'g', aisle: 'protein' },
  'ground turkey': { unit: 'g', aisle: 'protein' },
  'sliced turkey': { unit: 'g', aisle: 'protein' },
  'salmon fillet': { unit: 'g', aisle: 'protein' },
  'cod fillet': { unit: 'g', aisle: 'protein' },
  shrimp: { unit: 'g', aisle: 'protein' },
  'canned tuna': { unit: 'g', aisle: 'protein' },
  'smoked salmon': { unit: 'g', aisle: 'protein' },
  'firm tofu': { unit: 'g', aisle: 'protein' },
  eggs: { unit: 'pc', aisle: 'protein' },

  // Dairy & alternatives
  'greek yogurt': { unit: 'g', aisle: 'dairy' },
  'cottage cheese': { unit: 'g', aisle: 'dairy' },
  feta: { unit: 'g', aisle: 'dairy' },
  mozzarella: { unit: 'g', aisle: 'dairy' },
  'cream cheese': { unit: 'g', aisle: 'dairy' },
  'almond milk': { unit: 'ml', aisle: 'dairy' },
  'coconut milk': { unit: 'ml', aisle: 'dairy' },

  // Grains & bakery
  'rolled oats': { unit: 'g', aisle: 'grains' },
  granola: { unit: 'g', aisle: 'grains' },
  quinoa: { unit: 'g', aisle: 'grains' },
  'brown rice': { unit: 'g', aisle: 'grains' },
  'basmati rice': { unit: 'g', aisle: 'grains' },
  'whole wheat pasta': { unit: 'g', aisle: 'grains' },
  'rice noodles': { unit: 'g', aisle: 'grains' },
  'whole grain bread': { unit: 'pc', aisle: 'grains' },
  'whole wheat tortilla': { unit: 'pc', aisle: 'grains' },
  'whole grain bagel': { unit: 'pc', aisle: 'grains' },
  'pita bread': { unit: 'pc', aisle: 'grains' },

  // Pantry
  chickpeas: { unit: 'g', aisle: 'pantry' },
  'black beans': { unit: 'g', aisle: 'pantry' },
  'kidney beans': { unit: 'g', aisle: 'pantry' },
  'cannellini beans': { unit: 'g', aisle: 'pantry' },
  'red lentils': { unit: 'g', aisle: 'pantry' },
  'green lentils': { unit: 'g', aisle: 'pantry' },
  'tomato passata': { unit: 'ml', aisle: 'pantry' },
  salsa: { unit: 'g', aisle: 'pantry' },
  hummus: { unit: 'g', aisle: 'pantry' },
  tahini: { unit: 'tbsp', aisle: 'pantry' },
  'peanut butter': { unit: 'tbsp', aisle: 'pantry' },
  almonds: { unit: 'g', aisle: 'pantry' },
  walnuts: { unit: 'g', aisle: 'pantry' },
  raisins: { unit: 'g', aisle: 'pantry' },
  honey: { unit: 'tsp', aisle: 'pantry' },
  'chia seeds': { unit: 'tbsp', aisle: 'pantry' },
  flaxseed: { unit: 'tbsp', aisle: 'pantry' },
  'pea protein powder': { unit: 'g', aisle: 'pantry' },
  'soy sauce': { unit: 'tbsp', aisle: 'pantry' },
  'curry paste': { unit: 'tbsp', aisle: 'pantry' },
  'vegetable stock': { unit: 'ml', aisle: 'pantry' },

  // Staples (usually already in the cupboard)
  'olive oil': { unit: 'tbsp', aisle: 'staples' },
  'ground cumin': { unit: 'tsp', aisle: 'staples' },
  'garam masala': { unit: 'tsp', aisle: 'staples' },
  turmeric: { unit: 'tsp', aisle: 'staples' },
  'chili flakes': { unit: 'tsp', aisle: 'staples' },
  'dried oregano': { unit: 'tsp', aisle: 'staples' },
  'chili powder': { unit: 'tsp', aisle: 'staples' },
} as const satisfies Record<string, IngredientInfo>;

export type IngredientName = keyof typeof INGREDIENTS;

export const AISLE_LABELS: Record<Aisle, string> = {
  produce: 'Produce',
  protein: 'Meat, fish & eggs',
  dairy: 'Dairy & alternatives',
  grains: 'Grains & bakery',
  pantry: 'Pantry',
  staples: 'Staples to check',
};

export const AISLE_ORDER: Aisle[] = [
  'produce',
  'protein',
  'dairy',
  'grains',
  'pantry',
  'staples',
];
