import { StyleSheet, View } from 'react-native';

import { useThemeColors } from '@/hooks/useThemeColors';
import type { Diet } from '@/types/meals';

export const DIET_LABELS: Record<Diet, string> = { veg: 'Vegetarian', egg: 'Contains egg', nonVeg: 'Non-vegetarian' };

/** Square-with-dot food marker (green veg, orange egg, red non-veg). */
export function DietMarker({ diet, size = 22 }: { diet: Diet; size?: number }) {
  const colors = useThemeColors();
  const color = { veg: colors.vegIndicator, egg: colors.eggIndicator, nonVeg: colors.nonVegIndicator }[diet];

  return (
    <View
      accessible
      accessibilityLabel={DIET_LABELS[diet]}
      style={[
        styles.box,
        { width: size, height: size, borderRadius: size * 0.2, borderWidth: Math.max(1.5, size * 0.1), borderColor: color },
      ]}
    >
      <View style={{ width: size * 0.45, height: size * 0.45, borderRadius: size, backgroundColor: color }} />
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
