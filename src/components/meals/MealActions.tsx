import Ionicons from '@expo/vector-icons/Ionicons';
import { GlassView } from 'expo-glass-effect';
import { useMemo, type ReactNode } from 'react';
import { Pressable, StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

import { ThemedText } from '@/components/ThemedText';
import { useThemeColors } from '@/hooks/useThemeColors';
import type { MealStatus } from '@/types/meals';
import { HAS_LIQUID_GLASS } from '@/utils/glass';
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
  // Glass Skip stays clear when skipped, so white text wouldn't show; darken the text instead.
  const skipColor = skipped ? (HAS_LIQUID_GLASS ? colors.text : colors.textInverse) : colors.textMuted;

  return (
    <View style={styles.row}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={skipped ? 'Skipped' : 'Skip'}
        accessibilityState={{ selected: skipped }}
        onPress={onSkip}
        style={({ pressed }) => [styles.skip, pressed && styles.pressed]}
      >
        <ActionSurface
          // Clear glass in both states; the label and text colour show it's skipped.
          solidStyle={
            skipped
              ? { backgroundColor: colors.textMuted, borderColor: colors.textMuted }
              : { backgroundColor: colors.surfaceMuted, borderColor: colors.border }
          }
        >
          <Ionicons name="close" size={14} color={skipColor} />
          <ThemedText style={{ color: skipColor }}>{skipped ? 'Skipped' : 'Skip'}</ThemedText>
        </ActionSurface>
      </Pressable>

      <Pressable
        accessibilityRole="button"
        accessibilityLabel={eaten ? 'Eaten' : 'Mark as eaten'}
        accessibilityState={{ selected: eaten }}
        onPress={onMarkEaten}
        style={({ pressed }) => [styles.eaten, pressed && styles.pressed]}
      >
        <ActionSurface
          // Light green glass until eaten, then the full brand green.
          glassTint={eaten ? colors.primary : colors.primaryLight}
          solidStyle={
            eaten
              ? { backgroundColor: colors.primary, borderColor: colors.primary }
              : { backgroundColor: colors.primaryLight, borderColor: colors.primaryBorder }
          }
        >
          <Ionicons name="checkmark" size={16} color={eaten ? colors.textInverseOnPrimary : colors.primaryText} />
          <ThemedText type="link" style={{ color: eaten ? colors.textInverseOnPrimary : colors.primaryText }}>
            {eaten ? 'Eaten' : 'Mark as eaten'}
          </ThemedText>
        </ActionSurface>
      </Pressable>
    </View>
  );
}

/**
 * Button body: Liquid Glass (with `glassTint`) on iOS 26+, otherwise a solid bordered fill
 * (`solidStyle`). Not `isInteractive`: inside the meal ScrollView the interactive glass takes
 * the touch, so the Pressable never fires (the day pills are outside it and are fine).
 * Press feedback comes from the Pressable's opacity instead.
 */
function ActionSurface({
  glassTint,
  solidStyle,
  children,
}: {
  glassTint?: string;
  solidStyle: StyleProp<ViewStyle>;
  children: ReactNode;
}) {
  const styles = useStyles();

  return HAS_LIQUID_GLASS ? (
    <GlassView glassEffectStyle="regular" tintColor={glassTint} style={styles.button}>
      {children}
    </GlassView>
  ) : (
    <View style={[styles.button, styles.buttonSolid, solidStyle]}>{children}</View>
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
    },
    buttonSolid: {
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
