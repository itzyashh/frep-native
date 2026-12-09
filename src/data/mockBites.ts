import type { Bite } from '@/types/bites';

// TODO: replace with real content. Clips are placeholders, see assets/videos/CREDITS.md.
export const mockBites: Bite[] = [
  {
    id: 'creamy-tomato-spaghetti',
    video: require('@/assets/videos/creamy-tomato-spaghetti.mp4'),
    title: 'Creamy Tomato Spaghetti',
    caption: 'A one-pan pasta with a silky tomato cream sauce.',
    tags: ['Global', 'Quick'],
    diet: 'veg',
    source: 'Instagram Reel',
  },
  {
    id: 'crispy-cheese-tacos',
    video: require('@/assets/videos/crispy-cheese-tacos.mp4'),
    title: 'Crispy Cheese Tacos',
    caption: 'Cheese crisped right on the tortilla, then loaded up.',
    tags: ['Global'],
    diet: 'veg',
    source: 'Instagram Reel',
  },
  {
    id: 'pani-puri-pudina-pani',
    video: require('@/assets/videos/pani-puri-pudina-pani.mp4'),
    title: 'Pani Puri with Pudina Pani',
    caption: 'Crisp puris, spicy mint water and a sweet chutney finish.',
    tags: ['Desi', 'Street food'],
    diet: 'veg',
    source: 'Instagram Reel',
  },
];
