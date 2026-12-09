import type { Dish, DishDetail, Equipment, MealType } from '@/types/meals';

import { mockMeals } from './mockMeals';

// TODO: replace with real data from the recipe API.
// Ingredient and equipment photos aren't bundled yet, so each row shows an emoji instead.

const E = {
  knife: { name: 'Chef Knife', emoji: '🔪' },
  board: { name: 'Cutting Board', emoji: '🪵' },
  bowl: { name: 'Mixing Bowl', emoji: '🥣' },
  whisk: { name: 'Whisk', emoji: '🥄' },
  pan: { name: 'Frying Pan', emoji: '🍳' },
  tawa: { name: 'Tawa', emoji: '🍳' },
  kadai: { name: 'Kadai', emoji: '🥘' },
  pot: { name: 'Saucepan', emoji: '🍲' },
  pressureCooker: { name: 'Pressure Cooker', emoji: '🍲' },
  ladle: { name: 'Ladle', emoji: '🥄' },
  spatula: { name: 'Spatula', emoji: '🍴' },
  rollingPin: { name: 'Rolling Pin', emoji: '🪵' },
  blender: { name: 'Blender', emoji: '🌀' },
  grater: { name: 'Grater', emoji: '🧀' },
} satisfies Record<string, Equipment>;

const details: Record<string, DishDetail> = {
  'hara-pyaz-paratha': {
    description:
      'Whole-wheat flatbread stuffed with finely chopped spring onion, green chilli and ajwain, rolled thin and roasted on a hot tawa with a little ghee until golden and flaky. Best with chutney or a bowl of curd.',
    prepMinutes: 15,
    cookMinutes: 12,
    ingredients: [
      { name: 'Whole Wheat Flour', quantity: '1 cup', emoji: '🌾' },
      { name: 'Spring Onion', quantity: '3 stalks', emoji: '🧅' },
      { name: 'Green Chilli', quantity: '1 piece', emoji: '🌶️' },
      { name: 'Ajwain', quantity: '¼ tsp', emoji: '🌿' },
      { name: 'Red Chilli Powder', quantity: '½ tsp', emoji: '🌶️' },
      { name: 'Salt', quantity: '½ tsp', emoji: '🧂' },
      { name: 'Ghee', quantity: '2 tsp', emoji: '🧈' },
      { name: 'Water', quantity: 'As needed', emoji: '💧' },
    ],
    equipment: [E.bowl, E.knife, E.board, E.rollingPin, E.tawa, E.spatula],
    nutrition: { calories: 286.4, protein: 7.8, fat: 8.1, carbs: 44 },
  },
  'dhaniya-pudina-chutney': {
    description:
      'A bright, tangy green chutney of fresh coriander and mint ground with green chilli, ginger, lemon juice and a pinch of roasted cumin. Ready in minutes and keeps for two days in the fridge.',
    prepMinutes: 8,
    cookMinutes: 0,
    ingredients: [
      { name: 'Coriander Leaves', quantity: '1 cup', emoji: '🌿' },
      { name: 'Mint Leaves', quantity: '½ cup', emoji: '🌱' },
      { name: 'Green Chilli', quantity: '2 pieces', emoji: '🌶️' },
      { name: 'Ginger', quantity: '½ inch', emoji: '🫚' },
      { name: 'Lemon Juice', quantity: '1 tbsp', emoji: '🍋' },
      { name: 'Roasted Cumin', quantity: '½ tsp', emoji: '🟤' },
      { name: 'Salt', quantity: 'To taste', emoji: '🧂' },
    ],
    equipment: [E.knife, E.board, E.blender],
    nutrition: { calories: 18.2, protein: 0.9, fat: 0.3, carbs: 3.4 },
  },
  'batata-bhaji': {
    description:
      'Maharashtrian dry potato sabzi: boiled potatoes tossed with mustard seeds, curry leaves, green chilli and turmeric, finished with fresh coriander and a squeeze of lemon. Boil the potatoes ahead to save time.',
    prepMinutes: 10,
    cookMinutes: 15,
    ingredients: [
      { name: 'Potato', quantity: '3 medium', emoji: '🥔' },
      { name: 'Oil', quantity: '1 tbsp', emoji: '🫒' },
      { name: 'Mustard Seeds', quantity: '½ tsp', emoji: '⚫' },
      { name: 'Curry Leaves', quantity: '8 leaves', emoji: '🌿' },
      { name: 'Green Chilli', quantity: '2 pieces', emoji: '🌶️' },
      { name: 'Turmeric', quantity: '¼ tsp', emoji: '🟡' },
      { name: 'Onion', quantity: '1 small', emoji: '🧅' },
      { name: 'Lemon Juice', quantity: '1 tsp', emoji: '🍋' },
      { name: 'Coriander Leaves', quantity: '2 tbsp', emoji: '🌿' },
      { name: 'Salt', quantity: 'To taste', emoji: '🧂' },
    ],
    equipment: [E.pressureCooker, E.knife, E.board, E.kadai, E.spatula],
    nutrition: { calories: 212.6, protein: 4.1, fat: 5.4, carbs: 37 },
  },
  chapati: {
    description:
      'Soft, everyday whole-wheat rotis, kneaded into a smooth dough, rested, rolled thin and puffed over an open flame after a quick turn on the tawa.',
    prepMinutes: 15,
    cookMinutes: 10,
    ingredients: [
      { name: 'Whole Wheat Flour', quantity: '1 cup', emoji: '🌾' },
      { name: 'Water', quantity: '⅓ cup', emoji: '💧' },
      { name: 'Salt', quantity: '1 pinch', emoji: '🧂' },
      { name: 'Ghee', quantity: 'To taste', emoji: '🧈' },
    ],
    equipment: [E.bowl, E.rollingPin, E.tawa],
    nutrition: { calories: 104.3, protein: 3.6, fat: 2.1, carbs: 18 },
  },
  'sprouted-moong-masala': {
    description:
      'Sprouted green moong simmered in a sweet-sour gravy of kokum, jaggery and goda masala. Sprout the moong a day ahead, or use store-bought sprouts.',
    prepMinutes: 10,
    cookMinutes: 20,
    ingredients: [
      { name: 'Sprouted Moong', quantity: '1 cup', emoji: '🌱' },
      { name: 'Onion', quantity: '1 medium', emoji: '🧅' },
      { name: 'Kokum', quantity: '3 pieces', emoji: '🟣' },
      { name: 'Jaggery', quantity: '1 tsp', emoji: '🟫' },
      { name: 'Goda Masala', quantity: '1 tsp', emoji: '🟤' },
      { name: 'Grated Coconut', quantity: '2 tbsp', emoji: '🥥' },
      { name: 'Oil', quantity: '1 tbsp', emoji: '🫒' },
      { name: 'Salt', quantity: 'To taste', emoji: '🧂' },
    ],
    equipment: [E.knife, E.board, E.kadai, E.ladle],
    nutrition: { calories: 168.5, protein: 9.4, fat: 4.6, carbs: 23 },
  },
  pithla: {
    description:
      'Comforting gram-flour gravy tempered with mustard seeds, garlic and green chilli, whisked smooth and cooked until it thickens. A quick Maharashtrian staple with bhakri or rice.',
    prepMinutes: 5,
    cookMinutes: 12,
    ingredients: [
      { name: 'Besan', quantity: '½ cup', emoji: '🌾' },
      { name: 'Water', quantity: '1½ cups', emoji: '💧' },
      { name: 'Garlic', quantity: '4 cloves', emoji: '🧄' },
      { name: 'Green Chilli', quantity: '2 pieces', emoji: '🌶️' },
      { name: 'Mustard Seeds', quantity: '½ tsp', emoji: '⚫' },
      { name: 'Turmeric', quantity: '¼ tsp', emoji: '🟡' },
      { name: 'Oil', quantity: '1 tbsp', emoji: '🫒' },
      { name: 'Salt', quantity: 'To taste', emoji: '🧂' },
    ],
    equipment: [E.bowl, E.whisk, E.kadai, E.spatula],
    nutrition: { calories: 142.7, protein: 6.2, fat: 6.8, carbs: 14 },
  },
  'anda-korma': {
    description:
      'Boiled eggs in a rich, mildly spiced korma of browned onions, yoghurt, cashew paste and whole spices. Halve the eggs and score them so the gravy soaks in.',
    prepMinutes: 15,
    cookMinutes: 25,
    ingredients: [
      { name: 'Eggs', quantity: '4 pieces', emoji: '🥚' },
      { name: 'Onion', quantity: '2 medium', emoji: '🧅' },
      { name: 'Yoghurt', quantity: '½ cup', emoji: '🥛' },
      { name: 'Cashews', quantity: '10 pieces', emoji: '🥜' },
      { name: 'Ginger Garlic Paste', quantity: '1 tbsp', emoji: '🧄' },
      { name: 'Garam Masala', quantity: '1 tsp', emoji: '🟤' },
      { name: 'Kashmiri Chilli', quantity: '1 tsp', emoji: '🌶️' },
      { name: 'Whole Spices', quantity: '1 tsp', emoji: '🌰' },
      { name: 'Ghee', quantity: '2 tbsp', emoji: '🧈' },
      { name: 'Salt', quantity: 'To taste', emoji: '🧂' },
    ],
    equipment: [E.pot, E.knife, E.board, E.blender, E.kadai, E.ladle],
    nutrition: { calories: 318.9, protein: 15.2, fat: 22.4, carbs: 12 },
  },
  'hyderabadi-naan': {
    description:
      'Pillowy yeasted naan enriched with milk and yoghurt, brushed with butter and sprinkled with nigella seeds. Let the dough rise for an hour before rolling.',
    prepMinutes: 75,
    cookMinutes: 12,
    ingredients: [
      { name: 'Maida', quantity: '2 cups', emoji: '🌾' },
      { name: 'Yoghurt', quantity: '¼ cup', emoji: '🥛' },
      { name: 'Milk', quantity: '½ cup', emoji: '🥛' },
      { name: 'Instant Yeast', quantity: '1 tsp', emoji: '🟫' },
      { name: 'Sugar', quantity: '1 tsp', emoji: '🍬' },
      { name: 'Nigella Seeds', quantity: '1 tsp', emoji: '⚫' },
      { name: 'Butter', quantity: '2 tbsp', emoji: '🧈' },
      { name: 'Salt', quantity: '½ tsp', emoji: '🧂' },
    ],
    equipment: [E.bowl, E.rollingPin, E.tawa, E.spatula],
    nutrition: { calories: 262.1, protein: 7.5, fat: 6.9, carbs: 42 },
  },
  'sukha-kala-chana': {
    description:
      'Dry-style black chickpeas coated in onion, tomato and a punchy chana masala. Soak the chana overnight, then pressure-cook until tender.',
    prepMinutes: 10,
    cookMinutes: 30,
    ingredients: [
      { name: 'Kala Chana', quantity: '1 cup', emoji: '🫘' },
      { name: 'Onion', quantity: '1 medium', emoji: '🧅' },
      { name: 'Tomato', quantity: '1 medium', emoji: '🍅' },
      { name: 'Chana Masala', quantity: '1½ tsp', emoji: '🟤' },
      { name: 'Amchur', quantity: '½ tsp', emoji: '🥭' },
      { name: 'Green Chilli', quantity: '1 piece', emoji: '🌶️' },
      { name: 'Oil', quantity: '1 tbsp', emoji: '🫒' },
      { name: 'Salt', quantity: 'To taste', emoji: '🧂' },
    ],
    equipment: [E.pressureCooker, E.knife, E.board, E.kadai, E.spatula],
    nutrition: { calories: 196.3, protein: 10.8, fat: 4.9, carbs: 28 },
  },
};

export type DishWithDetail = {
  dish: Dish;
  /** The meal it's planned for, shown as the category chip. */
  mealType: MealType;
  detail?: DishDetail;
};

/** Looks a dish up in the planned meals and attaches its recipe details. */
export function getDishWithDetail(dishId: string): DishWithDetail | undefined {
  for (const meal of mockMeals) {
    const dish = [meal.main, ...meal.sides].find((d) => d.id === dishId);
    if (dish) return { dish, mealType: meal.type, detail: details[dishId] };
  }
  return undefined;
}
