import { useMemo } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/ThemedText';
import { useThemeColors } from '@/hooks/useThemeColors';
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
        style={({ pressed }) => [
          styles.menuButton,
          { backgroundColor: colors.surface, borderColor: colors.border },
          pressed && styles.pressed,
        ]}
      >
        <MenuIcon color={colors.text} />
        <ThemedText style={styles.menuLabel}>Menu</ThemedText>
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
