import type { Meal } from '@/types/meals';

// TODO: replace with real data per selected date (and add `image` URLs).
export const mockMeals: Meal[] = [
  {
    id: 'breakfast',
    type: 'breakfast',
    main: { id: 'hara-pyaz-paratha', name: 'Hara Pyaz Paratha', rating: 4.9, tags: ['Desi'], diet: 'veg' },
    sides: [
      {
        id: 'dhaniya-pudina-chutney',
        name: 'Dhaniya Pudina Chutney',
        rating: 4.6,
        tags: ['Low Carb', 'Low Fat'],
        diet: 'veg',
      },
    ],
  },
  {
    id: 'lunch',
    type: 'lunch',
    reminder: 'Other, 1 h before',
    main: { id: 'batata-bhaji', name: 'Batata Bhaji', tags: ['Desi'], diet: 'veg', needsPrep: true },
    sides: [
      { id: 'chapati', name: 'Chapati (Plain Roti)', rating: 3.9, tags: [], diet: 'veg' },
      {
        id: 'sprouted-moong-masala',
        name: 'Sprouted Moong Masala (Sprouts in Kokum-Jaggery Gravy)',
        rating: 4.3,
        tags: ['High Fiber'],
        diet: 'veg',
        needsPrep: true,
      },
      { id: 'pithla', name: 'Pithla (Spiced Gram Flour Gravy)', rating: 5.0, tags: [], diet: 'veg' },
    ],
  },
  {
    id: 'dinner',
    type: 'dinner',
    main: { id: 'anda-korma', name: 'Anda Korma (Egg Korma)', rating: 5.0, tags: ['Desi'], diet: 'egg' },
    sides: [
      { id: 'hyderabadi-naan', name: 'Hyderabadi Naan', tags: [], diet: 'veg', needsPrep: true },
      {
        id: 'sukha-kala-chana',
        name: 'Sukha Kala Chana Masala',
        rating: 4.3,
        tags: ['High Protein', 'Low Calorie'],
        diet: 'veg',
        needsPrep: true,
      },
    ],
  },
];
