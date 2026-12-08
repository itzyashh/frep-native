import { StyleSheet, View, type ViewProps } from 'react-native';

import { useThemeColors } from '@/hooks/useThemeColors';
import { useMetrics } from '@/utils/metrics';

export type GradientBackgroundProps = ViewProps & {
  /** Height of the gradient area from the top of the screen (default scales from 420). */
  height?: number;
};

/**
 * Lime-to-background header gradient, drawn behind screen content.
 * Uses React Native's built-in CSS `linear-gradient` support.
 */
export function GradientBackground({ height, style, ...rest }: GradientBackgroundProps) {
  const { headerGradient } = useThemeColors();
  const { ms } = useMetrics();
  const [top, middle, bottom] = headerGradient;

  return (
    <View
      pointerEvents="none"
      style={[
        styles.gradient,
        { height: height ?? ms(420), backgroundImage: `linear-gradient(180deg, ${top} 0%, ${middle} 55%, ${bottom} 100%)` },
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
