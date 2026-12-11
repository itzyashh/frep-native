import { Pressable, StyleSheet } from 'react-native';

import { ThemedText } from '@/components/ThemedText';
import { useThemeColors } from '@/hooks/useThemeColors';

type ToggleProps = { label: string; selected: boolean; onPress: () => void };

/** Pill under "All recipes", e.g. "High Protein". */
export function FilterChip({ label, selected, onPress }: ToggleProps) {
  const colors = useThemeColors();

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${label} filter`}
      accessibilityState={{ selected }}
      onPress={onPress}
      style={({ pressed }) => [
        styles.chip,
        selected
          ? { backgroundColor: colors.primaryDark, borderColor: colors.primaryDark }
          : { backgroundColor: colors.surface, borderColor: colors.border },
        pressed && styles.pressed,
      ]}
    >
      <ThemedText type="link" style={{ color: selected ? colors.textInverseOnPrimary : colors.text }}>
        {label}
      </ThemedText>
    </Pressable>
  );
}

/** Card under "Quick picks for any situation"; toggles a filter on the list below. */
export function QuickPickCard({ label, description, selected, onPress }: ToggleProps & { description: string }) {
  const colors = useThemeColors();

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected }}
      onPress={onPress}
      style={({ pressed }) => [
        styles.pick,
        { backgroundColor: selected ? colors.primaryLight : colors.surface },
        { borderColor: selected ? colors.primaryBorder : colors.border },
        pressed && styles.pressed,
      ]}
    >
      <ThemedText type="heading">{label}</ThemedText>
      <ThemedText themeColor="textSecondary">{description}</ThemedText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  chip: {
    paddingHorizontal: 18,
    paddingVertical: 8,
    borderRadius: 999,
    borderWidth: 1,
  },
  pick: {
    width: 170,
    gap: 4,
    padding: 14,
    borderRadius: 16,
    borderWidth: StyleSheet.hairlineWidth,
  },
  pressed: { opacity: 0.7 },
});
