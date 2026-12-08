import Ionicons from '@expo/vector-icons/Ionicons';
import { useMemo } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/ThemedText';
import { useThemeColors } from '@/hooks/useThemeColors';
import type { MealStatus } from '@/types/meals';
import { useMetrics, type Metrics } from '@/utils/metrics';

type MealActionsProps = {
  status: MealStatus;
  onSkip: () => void;
  onMarkEaten: () => void;
};

/** "Skip" and "Mark as eaten" buttons. Tapping the active one again undoes it. */
export function MealActions({ status, onSkip, onMarkEaten }: MealActionsProps) {
  const colors = useThemeColors();
  const styles = useStyles();
  const skipped = status === 'skipped';
  const eaten = status === 'eaten';

  return (
    <View style={styles.row}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={skipped ? 'Skipped' : 'Skip'}
        accessibilityState={{ selected: skipped }}
        onPress={onSkip}
        style={({ pressed }) => [
          styles.button,
          styles.skip,
          skipped
            ? { backgroundColor: colors.textMuted, borderColor: colors.textMuted }
            : { backgroundColor: colors.surfaceMuted, borderColor: colors.border },
          pressed && styles.pressed,
        ]}
      >
        <Ionicons name="close" size={14} color={skipped ? colors.textInverse : colors.textMuted} />
        <ThemedText themeColor={skipped ? 'textInverse' : 'textMuted'}>{skipped ? 'Skipped' : 'Skip'}</ThemedText>
      </Pressable>

      <Pressable
        accessibilityRole="button"
        accessibilityLabel={eaten ? 'Eaten' : 'Mark as eaten'}
        accessibilityState={{ selected: eaten }}
        onPress={onMarkEaten}
        style={({ pressed }) => [
          styles.button,
          styles.eaten,
          eaten
            ? { backgroundColor: colors.primary, borderColor: colors.primary }
            : { backgroundColor: colors.primaryLight, borderColor: colors.primaryBorder },
          pressed && styles.pressed,
        ]}
      >
        <Ionicons name="checkmark" size={16} color={eaten ? colors.textInverseOnPrimary : colors.primaryText} />
        <ThemedText type="link" style={{ color: eaten ? colors.textInverseOnPrimary : colors.primaryText }}>
          {eaten ? 'Eaten' : 'Mark as eaten'}
        </ThemedText>
      </Pressable>
    </View>
  );
}

function useStyles() {
  const { ms } = useMetrics();
  return useMemo(() => createStyles(ms), [ms]);
}

const createStyles = (ms: Metrics['ms']) =>
  StyleSheet.create({
    row: {
      flexDirection: 'row',
      gap: ms(10),
    },
    button: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 6,
      minHeight: ms(44),
      borderRadius: ms(12),
      borderWidth: 1,
    },
    skip: {
      flex: 1,
    },
    eaten: {
      flex: 2,
    },
    pressed: {
      opacity: 0.7,
    },
  });
