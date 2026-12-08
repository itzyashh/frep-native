import type { Meal } from '@/types/meals';

// TODO: replace with real data per selected date.
// Photos: Wikimedia Commons and AI-generated, see assets/images/meals/CREDITS.md.
export const mockMeals: Meal[] = [
  {
    id: 'breakfast',
    type: 'breakfast',
    main: {
      id: 'hara-pyaz-paratha',
      image: require('@/assets/images/meals/hara-pyaz-paratha.jpg'),
      name: 'Hara Pyaz Paratha',
      rating: 4.9,
      tags: ['Desi'],
      diet: 'veg',
    },
    sides: [
      {
        id: 'dhaniya-pudina-chutney',
        image: require('@/assets/images/meals/dhaniya-pudina-chutney.jpg'),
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
    main: {
      id: 'batata-bhaji',
      image: require('@/assets/images/meals/batata-bhaji.jpg'),
      name: 'Batata Bhaji',
      tags: ['Desi'],
      diet: 'veg',
      needsPrep: true,
    },
    sides: [
      {
        id: 'chapati',
        image: require('@/assets/images/meals/chapati.jpg'),
        name: 'Chapati (Plain Roti)',
        rating: 3.9,
        tags: [],
        diet: 'veg',
      },
      {
        id: 'sprouted-moong-masala',
        image: require('@/assets/images/meals/sprouted-moong-masala.jpg'),
        name: 'Sprouted Moong Masala (Sprouts in Kokum-Jaggery Gravy)',
        rating: 4.3,
        tags: ['High Fiber'],
        diet: 'veg',
        needsPrep: true,
      },
      {
        id: 'pithla',
        image: require('@/assets/images/meals/pithla.jpg'),
        name: 'Pithla (Spiced Gram Flour Gravy)',
        rating: 5.0,
        tags: [],
        diet: 'veg',
      },
    ],
  },
  {
    id: 'dinner',
    type: 'dinner',
    main: {
      id: 'anda-korma',
      image: require('@/assets/images/meals/anda-korma.jpg'),
      name: 'Anda Korma (Egg Korma)',
      rating: 5.0,
      tags: ['Desi'],
      diet: 'egg',
    },
    sides: [
      {
        id: 'hyderabadi-naan',
        image: require('@/assets/images/meals/hyderabadi-naan.jpg'),
        name: 'Hyderabadi Naan',
        tags: [],
        diet: 'veg',
        needsPrep: true,
      },
      {
        id: 'sukha-kala-chana',
        image: require('@/assets/images/meals/sukha-kala-chana.jpg'),
        name: 'Sukha Kala Chana Masala',
        rating: 4.3,
        tags: ['High Protein', 'Low Calorie'],
        diet: 'veg',
        needsPrep: true,
      },
    ],
  },
];
