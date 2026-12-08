import { View, type ViewProps } from 'react-native';

import type { ThemeColor } from '@/constants/Colors';
import { useThemeColor } from '@/hooks/useThemeColors';

export type ThemedViewProps = ViewProps & {
  /** Palette color used as background (default: `background`). */
  type?: ThemeColor;
  lightColor?: string;
  darkColor?: string;
};

export function ThemedView({ style, type = 'background', lightColor, darkColor, ...rest }: ThemedViewProps) {
  const backgroundColor = useThemeColor({ light: lightColor, dark: darkColor }, type);

  return <View style={[{ backgroundColor }, style]} {...rest} />;
}
