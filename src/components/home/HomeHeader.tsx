import { Pressable, StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/ThemedText';
import { useThemeColors } from '@/hooks/useThemeColors';

type HomeHeaderProps = {
  title?: string;
  onMenuPress?: () => void;
};

export function HomeHeader({ title = "This week's plan", onMenuPress }: HomeHeaderProps) {
  const colors = useThemeColors();

  return (
    <View style={styles.container}>
      <ThemedText type="title" numberOfLines={1} style={styles.title}>
        {title}
      </ThemedText>

      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Open menu"
        onPress={onMenuPress}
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
  return (
    <View style={styles.icon}>
      {[16, 13, 9].map((width) => (
        <View key={width} style={[styles.iconBar, { width, backgroundColor: color }]} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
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
    gap: 8,
    height: 36,
    paddingHorizontal: 16,
    borderRadius: 18,
    borderWidth: 1,
  },
  pressed: {
    opacity: 0.7,
  },
  menuLabel: {
    fontSize: 17,
    lineHeight: 22,
  },
  icon: {
    gap: 3,
  },
  iconBar: {
    height: 2,
    borderRadius: 1,
  },
});
