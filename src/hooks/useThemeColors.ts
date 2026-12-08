import { useColorScheme } from 'react-native';

import { Colors, type ThemeColors, type ThemeName } from '@/constants/Colors';

/** Current theme name based on the device setting (falls back to light). */
export function useThemeName(): ThemeName {
  return useColorScheme() === 'dark' ? 'dark' : 'light';
}

/** Color palette for the current device theme. */
export function useThemeColors(): ThemeColors {
  return Colors[useThemeName()];
}
