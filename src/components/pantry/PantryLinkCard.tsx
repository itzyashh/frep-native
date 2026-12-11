import Ionicons from '@expo/vector-icons/Ionicons';
import type { ReactNode } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/ThemedText';
import { useThemeColors } from '@/hooks/useThemeColors';

type PantryLinkCardProps = {
  title: string;
  subtitle?: string;
  /** Contents of the rounded icon tile on the left. */
  icon: ReactNode;
  /** Tile background; defaults to the muted surface. */
  iconBackground?: string;
  onPress?: () => void;
};

/** Large tappable row on the Pantry screen, e.g. "Ingredients ›". */
export function PantryLinkCard({ title, subtitle, icon, iconBackground, onPress }: PantryLinkCardProps) {
  const colors = useThemeColors();

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={subtitle ? `${title}, ${subtitle}` : title}
      onPress={onPress}
      style={({ pressed }) => [
        styles.card,
        { backgroundColor: colors.surface, borderColor: colors.border },
        pressed && styles.pressed,
      ]}
    >
      <View style={[styles.tile, { backgroundColor: iconBackground ?? colors.surfaceMuted }]}>{icon}</View>
      <View style={styles.text}>
        <ThemedText type="heading" style={styles.title}>
          {title}
        </ThemedText>
        {subtitle ? <ThemedText themeColor="textSecondary">{subtitle}</ThemedText> : null}
      </View>
      <Ionicons name="chevron-forward" size={20} color={colors.textMuted} />
    </Pressable>
  );
}

/** Emoji glyph sized for the icon tile. */
export function PantryEmoji({ children }: { children: string }) {
  return (
    <ThemedText style={styles.emoji} accessibilityElementsHidden importantForAccessibility="no">
      {children}
    </ThemedText>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    padding: 16,
    borderRadius: 22,
    borderWidth: StyleSheet.hairlineWidth,
    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.04)',
  },
  tile: { width: 56, height: 56, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  text: { flex: 1, gap: 2 },
  title: { fontSize: 19, lineHeight: 24 },
  emoji: { fontSize: 30, lineHeight: 36 },
  pressed: { opacity: 0.7 },
});
