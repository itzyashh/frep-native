/**
 * Learn more about light and dark modes:
 * https://docs.expo.dev/guides/color-schemes/
 */

import { Colors, type ThemeColor, type ThemeColors, type ThemeName } from '@/constants/Colors';
import { useColorScheme } from 'react-native';

/** Current theme name based on the device setting (falls back to light). */
export function useThemeName(): ThemeName {
  return useColorScheme() === 'dark' ? 'dark' : 'light';
}

/** Color palette for the current device theme. */
export function useThemeColors(): ThemeColors {
  return Colors[useThemeName()];
}

/**
 * A single color for the current theme. Per-theme overrides in `props`
 * (`light` / `dark`) win over the palette value.
 */
export function useThemeColor(props: { light?: string; dark?: string }, colorName: ThemeColor): string {
  const theme = useThemeName();
  return props[theme] ?? Colors[theme][colorName];
}
