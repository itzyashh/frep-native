/**
 * App color palette, derived from the "This week's plan" (Meals) screen.
 */

export const Colors = {
  // Brand greens
  primary: '#8DC63F', // selected day pill, header gradient top
  primaryDark: '#2E6B34', // feedback card icon background, active tab icon
  primaryText: '#3A7D1E', // green button labels ("Yes", "More desi")
  primaryLight: '#EEF5DC', // feedback card background, tag chips
  primaryBorder: '#A9D15A', // feedback card / mark-as-eaten border
  primarySoft: '#E3EFC9', // "+" icon circle background

  // Header gradient (top -> bottom)
  headerGradient: ['#ADD34C', '#DCEBB5', '#F2F2F2'] as const,

  // Backgrounds & surfaces
  background: '#F2F2F2',
  surface: '#FFFFFF',
  overlay: 'rgba(0, 0, 0, 0.5)',

  // Text
  text: '#1A1A1A',
  textSecondary: '#555555',
  textMuted: '#8A8A8A', // inactive tabs, day letters
  textInverse: '#FFFFFF',
  sectionLabel: '#6B6B6B', // "BREAKFAST"

  // Borders & dividers
  border: '#E5E5E5',
  divider: '#D9D9D9',
  dashedBorder: '#D4D4D4', // "Add side dish" card

  // Accents
  accent: '#F2C14E', // clock badges on day pills
  star: '#F5B731', // rating star
  vegIndicator: '#2E8B3A', // veg square marker
  heart: '#FFFFFF',
  secondary: '#5B4CE0', // purple pill (status bar)

  // Tab bar
  tabBarBackground: '#FFFFFF',
  tabActive: '#2E6B34',
  tabInactive: '#9A9A9A',
  fab: '#1A1A1A', // center floating action button

  // Tag chips
  tagBackground: '#EEF5DC',
  tagText: '#3A7D1E',

  // Feedback states
  success: '#4CAF50',
  warning: '#F2C14E',
  error: '#E53935',
} as const;

export type ColorName = keyof typeof Colors;

export default Colors;
