import Ionicons from '@expo/vector-icons/Ionicons';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import {
  Onest_300Light,
  Onest_400Regular,
  Onest_500Medium,
  Onest_600SemiBold,
  Onest_700Bold,
} from '@expo-google-fonts/onest';

/**
 * Onest font families. Custom fonts ignore `fontWeight` on Android, so pick
 * the weight with `fontFamily` (e.g. `Fonts.semiBold`) instead.
 */
export const Fonts = {
  light: 'Onest_300Light',
  regular: 'Onest_400Regular',
  medium: 'Onest_500Medium',
  semiBold: 'Onest_600SemiBold',
  bold: 'Onest_700Bold',
} as const;

/** Font files to load at startup, keyed by family name (icon fonts included, so icons never pop in). */
export const FontAssets = {
  ...Ionicons.font,
  ...MaterialCommunityIcons.font,
  [Fonts.light]: Onest_300Light,
  [Fonts.regular]: Onest_400Regular,
  [Fonts.medium]: Onest_500Medium,
  [Fonts.semiBold]: Onest_600SemiBold,
  [Fonts.bold]: Onest_700Bold,
};
