import { GlassView } from 'expo-glass-effect';
import { useMemo } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/ThemedText';
import { useThemeColors } from '@/hooks/useThemeColors';
import { HAS_LIQUID_GLASS } from '@/utils/glass';
import { useMetrics, type Metrics } from '@/utils/metrics';

type HomeHeaderProps = {
  title?: string;
  onMenuPress?: () => void;
  onMenuLongPress?: () => void;
};

export function HomeHeader({ title = "This week's plan", onMenuPress, onMenuLongPress }: HomeHeaderProps) {
  const colors = useThemeColors();
  const styles = useStyles();

  return (
    <View style={styles.container}>
      <ThemedText type="title" numberOfLines={1} style={styles.title}>
        {title}
      </ThemedText>

      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Open menu"
        onPress={onMenuPress}
        onLongPress={onMenuLongPress}
        // Screen-reader equivalent of the long press.
        accessibilityActions={onMenuLongPress ? [{ name: 'longpress', label: 'Switch tab bar style' }] : undefined}
        onAccessibilityAction={(event) => {
          if (event.nativeEvent.actionName === 'longpress') onMenuLongPress?.();
        }}
        hitSlop={8}
        // Glass gives its own press feedback (`isInteractive`), so only dim the solid fallback.
        style={({ pressed }) => [pressed && !HAS_LIQUID_GLASS && styles.pressed]}
      >
        {HAS_LIQUID_GLASS ? (
          <GlassView glassEffectStyle="regular" tintColor={colors.glassTint} isInteractive style={styles.menuButton}>
            <MenuIcon color={colors.text} />
            <ThemedText style={styles.menuLabel}>Menu</ThemedText>
          </GlassView>
        ) : (
          <View
            style={[
              styles.menuButton,
              styles.menuButtonSolid,
              { backgroundColor: colors.surface, borderColor: colors.border },
            ]}
          >
            <MenuIcon color={colors.text} />
            <ThemedText style={styles.menuLabel}>Menu</ThemedText>
          </View>
        )}
      </Pressable>
    </View>
  );
}

/** Three left-aligned bars of decreasing width. */
function MenuIcon({ color }: { color: string }) {
  const styles = useStyles();
  const { ms } = useMetrics();

  return (
    <View style={styles.icon}>
      {[16, 13, 9].map((width) => (
        <View key={width} style={[styles.iconBar, { width: ms(width), backgroundColor: color }]} />
      ))}
    </View>
  );
}

function useStyles() {
  const { ms } = useMetrics();
  return useMemo(() => createStyles(ms), [ms]);
}

const createStyles = (ms: Metrics['ms']) =>
  StyleSheet.create({
    container: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: 12,
      paddingHorizontal: 16,
      paddingVertical: 8,
    },
    title: {
      flexShrink: 1,
    },
    menuButton: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: ms(8),
      height: ms(36),
      paddingHorizontal: ms(16),
      borderRadius: ms(18),
    },
    menuButtonSolid: {
      borderWidth: 1,
    },
    pressed: {
      opacity: 0.7,
    },
    menuLabel: {
      fontSize: 14,
      lineHeight: 18,
    },
    icon: {
      gap: ms(3),
    },
    iconBar: {
      height: 2,
      borderRadius: 1,
    },
  });
