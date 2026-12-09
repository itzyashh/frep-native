import Ionicons from '@expo/vector-icons/Ionicons';
import { GlassView } from 'expo-glass-effect';
import type { ComponentProps } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { useThemeColors } from '@/hooks/useThemeColors';
import { HAS_LIQUID_GLASS } from '@/utils/glass';

type HeaderButtonProps = {
  icon: ComponentProps<typeof Ionicons>['name'];
  iconColor?: string;
  accessibilityLabel: string;
  selected?: boolean;
  onPress: () => void;
};

const SIZE = 40;

/** Square button floating over the dish photo: Liquid Glass on iOS 26+, solid surface elsewhere. */
export function HeaderButton({ icon, iconColor, accessibilityLabel, selected, onPress }: HeaderButtonProps) {
  const colors = useThemeColors();
  const glyph = <Ionicons name={icon} size={20} color={iconColor ?? colors.text} />;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      accessibilityState={selected != null ? { selected } : undefined}
      onPress={onPress}
      hitSlop={6}
      style={({ pressed }) => pressed && { transform: [{ scale: 0.94 }] }}
    >
      {HAS_LIQUID_GLASS ? (
        <GlassView glassEffectStyle="regular" isInteractive style={styles.button}>
          {glyph}
        </GlassView>
      ) : (
        <View style={[styles.button, styles.solid, { backgroundColor: colors.surface }]}>{glyph}</View>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    width: SIZE,
    height: SIZE,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  solid: {
    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.15)',
  },
});
