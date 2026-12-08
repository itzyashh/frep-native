import { StyleSheet, Text, type TextProps } from 'react-native';

import type { ThemeColor } from '@/constants/Colors';
import { Fonts } from '@/constants/Fonts';
import { useThemeColor } from '@/hooks/useThemeColors';

export type ThemedTextProps = TextProps & {
  type?: 'default' | 'title' | 'subtitle' | 'heading' | 'sectionLabel' | 'small' | 'smallBold' | 'link';
  /** Palette color used for the text (default depends on `type`). */
  themeColor?: ThemeColor;
  lightColor?: string;
  darkColor?: string;
};

const defaultColorForType: Partial<Record<NonNullable<ThemedTextProps['type']>, ThemeColor>> = {
  sectionLabel: 'sectionLabel',
  link: 'primaryText',
};

export function ThemedText({
  style,
  type = 'default',
  themeColor,
  lightColor,
  darkColor,
  ...rest
}: ThemedTextProps) {
  const color = useThemeColor(
    { light: lightColor, dark: darkColor },
    themeColor ?? defaultColorForType[type] ?? 'text',
  );

  return <Text style={[{ color }, styles[type], style]} {...rest} />;
}

const styles = StyleSheet.create({
  // Body text, e.g. "Week one is done. One tap helps us get it right."
  default: {
    fontSize: 14,
    lineHeight: 20,
    fontFamily: Fonts.regular,
  },
  // Screen title, e.g. "This week's plan"
  title: {
    fontSize: 20,
    lineHeight: 26,
    fontFamily: Fonts.regular,
  },
  // e.g. "Wednesday, 9 Dec"
  subtitle: {
    fontSize: 16,
    lineHeight: 22,
    fontFamily: Fonts.regular,
  },
  // Card headings, e.g. "Hara Pyaz Paratha"
  heading: {
    fontSize: 17,
    lineHeight: 22,
    fontFamily: Fonts.bold,
  },
  // Section dividers, e.g. "BREAKFAST"
  sectionLabel: {
    fontSize: 11,
    lineHeight: 16,
    fontFamily: Fonts.bold,
    letterSpacing: 1.2,
    textTransform: 'uppercase',
  },
  small: {
    fontSize: 12,
    lineHeight: 16,
    fontFamily: Fonts.regular,
  },
  smallBold: {
    fontSize: 12,
    lineHeight: 16,
    fontFamily: Fonts.bold,
  },
  link: {
    fontSize: 14,
    lineHeight: 20,
    fontFamily: Fonts.medium,
  },
});
