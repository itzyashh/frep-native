export type Diet = 'veg' | 'egg' | 'nonVeg';

export type Dish = {
  id: string;
  name: string;
  /** Bundled image (`require(...)`) or remote URL. A placeholder is shown when missing. */
  image?: number | string;
  rating?: number;
  tags: string[];
  diet: Diet;
  /** Shows the yellow clock and highlight, e.g. something to prep ahead. */
  needsPrep?: boolean;
};

export type MealType = 'breakfast' | 'lunch' | 'dinner';

export type MealStatus = 'planned' | 'eaten' | 'skipped';

export type Meal = {
  id: string;
  type: MealType;
  main: Dish;
  sides: Dish[];
  /** Yellow banner above the main dish, e.g. "Other, 1 h before". */
  reminder?: string;
};

export type Ingredient = {
  name: string;
  /** e.g. "½ cup", "To taste". */
  quantity: string;
  /** Bundled image or remote URL; `emoji` is shown until there is one. */
  image?: number | string;
  emoji?: string;
};

export type Equipment = {
  name: string;
  image?: number | string;
  emoji?: string;
};

export type Nutrition = {
  calories: number;
  /** Grams. */
  protein: number;
  fat: number;
  carbs: number;
};

/** Everything the dish detail screen shows beyond the card data in `Dish`. */
export type DishDetail = {
  description: string;
  prepMinutes: number;
  cookMinutes: number;
  ingredients: Ingredient[];
  equipment: Equipment[];
  /** Per serving. */
  nutrition: Nutrition;
};
