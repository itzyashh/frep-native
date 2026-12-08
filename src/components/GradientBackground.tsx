import { StyleSheet, View, type ViewProps } from 'react-native';

import { useThemeColors } from '@/hooks/useThemeColors';

export type GradientBackgroundProps = ViewProps & {
  /** Height of the gradient area, measured from the top of the screen. */
  height?: number;
};

/**
 * Lime-to-background header gradient, drawn behind screen content.
 * Uses React Native's built-in CSS `linear-gradient` support.
 */
export function GradientBackground({ height = 420, style, ...rest }: GradientBackgroundProps) {
  const { headerGradient } = useThemeColors();
  const [top, middle, bottom] = headerGradient;

  return (
    <View
      pointerEvents="none"
      style={[
        styles.gradient,
        { height, backgroundImage: `linear-gradient(180deg, ${top} 0%, ${middle} 55%, ${bottom} 100%)` },
        style,
      ]}
      {...rest}
    />
  );
}

const styles = StyleSheet.create({
  gradient: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
  },
});
