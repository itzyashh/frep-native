import Ionicons from '@expo/vector-icons/Ionicons';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Fonts } from '@/constants/Fonts';
import { useThemeColors } from '@/hooks/useThemeColors';
import type { Dish } from '@/types/meals';

type DishActionsContentProps = {
  dish: Dish;
  subtitle: string;
  isFavorite: boolean;
  /** Each action closes the sheet first; the platform sheet decides how it animates away. */
  onAction: (action: 'swap' | 'favorite' | 'notForUs' | 'cancel') => void;
};

/** Body of the dish ⋯ sheet, shared by the SwiftUI (iOS) and Material 3 (Android) sheets. */
export function DishActionsContent({ dish, subtitle, isFavorite, onAction }: DishActionsContentProps) {
  const colors = useThemeColors();

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: colors.text }]} numberOfLines={2}>
          {dish.name}
        </Text>
        <Text style={[styles.subtitle, { color: colors.textMuted }]}>{subtitle}</Text>
      </View>

      <View style={styles.rows}>
        <ActionRow icon="pencil-outline" label="Swap this dish" onPress={() => onAction('swap')} />
        <ActionRow
          icon={isFavorite ? 'heart' : 'heart-outline'}
          label={isFavorite ? 'Remove from favourites' : 'Add to favourites'}
          onPress={() => onAction('favorite')}
        />
        <ActionRow
          icon="ban-outline"
          label="Not for us"
          detail="Stop planning this dish"
          destructive
          onPress={() => onAction('notForUs')}
        />
      </View>

      <Pressable
        onPress={() => onAction('cancel')}
        style={({ pressed }) => [styles.cancel, pressed && styles.pressed]}
        accessibilityRole="button"
      >
        <Text style={[styles.cancelText, { color: colors.textMuted }]}>Cancel</Text>
      </Pressable>
    </View>
  );
}

type ActionRowProps = {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  detail?: string;
  destructive?: boolean;
  onPress: () => void;
};

function ActionRow({ icon, label, detail, destructive, onPress }: ActionRowProps) {
  const colors = useThemeColors();
  const tint = destructive ? colors.error : colors.text;

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.row,
        { backgroundColor: colors.background },
        pressed && styles.pressed,
      ]}
      accessibilityRole="button"
      accessibilityLabel={detail ? `${label}. ${detail}` : label}
    >
      <Ionicons name={icon} size={24} color={tint} />
      <View style={styles.rowText}>
        <Text style={[styles.rowLabel, { color: tint }]}>{label}</Text>
        {detail && <Text style={[styles.rowDetail, { color: colors.textMuted }]}>{detail}</Text>}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 24,
    paddingTop: 24,
    paddingBottom: 12,
    gap: 20,
  },
  header: {
    gap: 4,
  },
  title: {
    fontFamily: Fonts.bold,
    fontSize: 20,
  },
  subtitle: {
    fontFamily: Fonts.regular,
    fontSize: 15,
  },
  rows: {
    gap: 10,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    minHeight: 60,
    paddingHorizontal: 18,
    paddingVertical: 12,
    borderRadius: 16,
    borderCurve: 'continuous',
  },
  rowText: {
    flex: 1,
    gap: 2,
  },
  rowLabel: {
    fontFamily: Fonts.medium,
    fontSize: 17,
  },
  rowDetail: {
    fontFamily: Fonts.regular,
    fontSize: 14,
  },
  cancel: {
    alignItems: 'center',
    paddingVertical: 12,
  },
  cancelText: {
    fontFamily: Fonts.medium,
    fontSize: 17,
  },
  pressed: {
    opacity: 0.6,
  },
});
