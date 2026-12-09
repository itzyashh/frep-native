/**
 * App color palette, derived from the "This week's plan" (Meals) screen.
 * Light and dark themes share the same keys so components can switch freely.
 * Use via the `useThemeColors()` hook in `@/hooks/useThemeColors`.
 */

const light = {
  // Brand greens
  primary: '#8DC63F', // selected day pill, header gradient top
  primaryDark: '#2E6B34', // feedback card icon background, active tab icon
  primaryText: '#3A7D1E', // green button labels ("Yes", "More desi")
  primaryLight: '#EEF5DC', // feedback card background, tag chips
  primaryBorder: '#A9D15A', // feedback card / mark-as-eaten border
  primarySoft: '#E3EFC9', // "+" icon circle background

  // Header gradient (top -> bottom)
  headerGradient: ['#ADD34C', '#DCEBB5', '#F2F2F2'] as readonly [string, string, string],

  // Backgrounds & surfaces
  background: '#F2F2F2',
  surface: '#FFFFFF',
  surfaceMuted: '#F7F7F7', // "Skip" button
  overlay: 'rgba(0, 0, 0, 0.5)',
  glassTint: 'rgba(255, 255, 255, 0.18)', // light frosting on header glass (menu, day pills)

  // Text
  text: '#1A1A1A',
  textSecondary: '#555555',
  textMuted: '#8A8A8A', // inactive tabs, day letters
  textInverse: '#FFFFFF',
  textInverseOnPrimary: '#FFFFFF', // text on primary green (selected day)
  sectionLabel: '#6B6B6B', // "BREAKFAST"

  // Borders & dividers
  border: '#E5E5E5',
  divider: '#D9D9D9',
  dashedBorder: '#D4D4D4', // "Add side dish" card

  // Accents
  accent: '#F2C14E', // clock badges on day pills
  badgeIcon: '#1A1A1A', // clock icon on the yellow badge
  star: '#F5B731', // rating star
  vegIndicator: '#2E8B3A', // veg square marker
  eggIndicator: '#D98A1F', // egg square marker
  nonVegIndicator: '#B3261E', // non-veg square marker
  highlight: '#F2C14E', // reminder banner + border on dishes that need prep
  highlightText: '#2B2100',
  heart: '#FFFFFF',
  secondary: '#5B4CE0', // purple pill (status bar)

  // Nutrition icons (dish detail)
  calories: '#F0701A',
  protein: '#7B5CD6',
  fat: '#E8B10E',
  carbs: '#D9861F',

  // Tab bar
  tabBarBackground: '#FFFFFF',
  tabActive: '#2E6B34',
  tabInactive: '#9A9A9A',
  fab: '#1A1A1A', // center floating action button
  fabIcon: '#FFFFFF',

  // Tag chips
  tagBackground: '#EEF5DC',
  tagText: '#3A7D1E',

  // Feedback states
  success: '#4CAF50',
  warning: '#F2C14E',
  error: '#E53935',
};

export type ThemeColors = typeof light;

const dark: ThemeColors = {
  // Brand greens
  primary: '#8DC63F',
  primaryDark: '#3F8A46',
  primaryText: '#A6D86A',
  primaryLight: '#1F2A14',
  primarySoft: '#2A3A1A',
  primaryBorder: '#4F6E24',

  // Header gradient (top -> bottom)
  headerGradient: ['#3D5A16', '#1C2413', '#121212'],

  // Backgrounds & surfaces
  background: '#121212',
  surface: '#1E1E1E',
  surfaceMuted: '#262626',
  overlay: 'rgba(0, 0, 0, 0.7)',
  glassTint: 'rgba(255, 255, 255, 0.08)',

  // Text
  text: '#F2F2F2',
  textSecondary: '#BDBDBD',
  textMuted: '#8A8A8A',
  textInverse: '#1A1A1A',
  textInverseOnPrimary: '#FFFFFF',
  sectionLabel: '#9E9E9E',

  // Borders & dividers
  border: '#2C2C2C',
  divider: '#333333',
  dashedBorder: '#3D3D3D',

  // Accents
  accent: '#F2C14E',
  badgeIcon: '#1A1A1A',
  star: '#F5B731',
  vegIndicator: '#4CAF50',
  eggIndicator: '#E59B33',
  nonVegIndicator: '#E0574F',
  highlight: '#D9A93A',
  highlightText: '#1A1400',
  heart: '#FFFFFF',
  secondary: '#7B6EF0',

  // Nutrition icons (dish detail)
  calories: '#FF8A3D',
  protein: '#A08BF0',
  fat: '#F5C842',
  carbs: '#F0A040',

  // Tab bar
  tabBarBackground: '#1E1E1E',
  tabActive: '#A6D86A',
  tabInactive: '#7A7A7A',
  fab: '#F2F2F2',
  fabIcon: '#1A1A1A',

  // Tag chips
  tagBackground: '#24331A',
  tagText: '#A6D86A',

  // Feedback states
  success: '#66BB6A',
  warning: '#F2C14E',
  error: '#EF5350',
};

export const Colors = { light, dark } as const;

export type ThemeName = keyof typeof Colors;
export type ColorName = keyof ThemeColors;

/** Color names whose value is a single color string (excludes gradients). */
export type ThemeColor = {
  [K in ColorName]: ThemeColors[K] extends string ? K : never;
}[ColorName];

export default Colors;
