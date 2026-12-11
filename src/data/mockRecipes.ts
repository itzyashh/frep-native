import type { Recipe, RecipeFilter } from '@/types/recipes';

import { getDishWithDetail } from './mockDishDetails';

// TODO: replace with the recipe API (search, paging, filters server-side).
// Built from the dishes we have photos and details for, so every card opens a real detail screen.

const EXTRA: Record<string, { cuisine: string; labels: RecipeFilter[] }> = {
  'hara-pyaz-paratha': { cuisine: 'Punjabi', labels: [] },
  'anda-korma': { cuisine: 'Mughlai', labels: ['highProtein'] },
  'sukha-kala-chana': { cuisine: 'North Indian', labels: ['highProtein', 'highFibre', 'lowCalorie'] },
  pithla: { cuisine: 'Maharashtrian', labels: ['recovery'] },
  'sprouted-moong-masala': { cuisine: 'Maharashtrian', labels: ['highFibre', 'highProtein', 'recovery'] },
  'batata-bhaji': { cuisine: 'Maharashtrian', labels: [] },
  'hyderabadi-naan': { cuisine: 'Hyderabadi', labels: [] },
  chapati: { cuisine: 'North Indian', labels: ['lowCalorie', 'recovery'] },
  'dhaniya-pudina-chutney': { cuisine: 'Pan-Indian', labels: ['lowCalorie'] },
};

export const mockRecipes: Recipe[] = Object.entries(EXTRA).flatMap(([id, extra]) => {
  const data = getDishWithDetail(id);
  if (!data) return [];
  const { dish, detail } = data;
  return [
    {
      id,
      name: dish.name,
      image: dish.image,
      cuisine: extra.cuisine,
      diet: dish.diet,
      minutes: detail ? detail.prepMinutes + detail.cookMinutes : 30,
      kcal: detail?.nutrition.calories ?? 0,
      rating: dish.rating,
      labels: extra.labels,
    },
  ];
});

/** Shown next to "All recipes"; the full catalogue isn't bundled. */
export const RECIPE_CATALOGUE_SIZE = '9000+';

export function matchesFilter(recipe: Recipe, filter: RecipeFilter): boolean {
  if (filter === 'veg') return recipe.diet === 'veg';
  if (filter === 'quick') return recipe.minutes < 30;
  return recipe.labels.includes(filter);
}
