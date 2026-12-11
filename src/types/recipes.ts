import type { Diet } from './meals';

export type RecipeFilter = 'veg' | 'highProtein' | 'highFibre' | 'lowCalorie' | 'quick' | 'recovery';

export type Recipe = {
  /** Same id as the dish, so the card opens `/dish/[id]`. */
  id: string;
  name: string;
  image?: number | string;
  cuisine: string;
  diet: Diet;
  /** Prep + cook time. */
  minutes: number;
  /** Per serving. */
  kcal: number;
  rating?: number;
  /** Filters this recipe matches (besides `veg` and `quick`, which come from `diet` and `minutes`). */
  labels: RecipeFilter[];
};
