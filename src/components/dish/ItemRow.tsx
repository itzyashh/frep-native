import Ionicons from '@expo/vector-icons/Ionicons';
import { useMemo } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { DishImage } from '@/components/meals/DishImage';
import { ThemedText } from '@/components/ThemedText';
import { Fonts } from '@/constants/Fonts';
import { useThemeColors } from '@/hooks/useThemeColors';
import { useMetrics, type Metrics } from '@/utils/metrics';

type ItemRowProps = {
  name: string;
  /** Second line, e.g. an ingredient's quantity. */
  detail?: string;
  image?: number | string;
  /** Shown in the thumbnail when there is no image. */
  emoji?: string;
  /** Hides the divider under the last row. */
  last?: boolean;
  /** Adds a checkbox on the right and makes the whole row toggle it. */
  checked?: boolean;
  onToggle?: () => void;
};

/** Ingredient or equipment row: thumbnail, name, optional detail and checkbox. */
export function ItemRow({ name, detail, image, emoji, last, checked, onToggle }: ItemRowProps) {
  const colors = useThemeColors();
  const styles = useStyles();
  const checkable = onToggle != null;

  const content = (
    <>
      {image != null ? (
        <DishImage source={image} style={styles.thumb} iconSize={22} />
      ) : (
        <View style={[styles.thumb, { backgroundColor: colors.surfaceMuted }]}>
          <Text style={styles.emoji} accessibilityElementsHidden importantForAccessibility="no">
            {emoji}
          </Text>
        </View>
      )}

      <View style={styles.body}>
        <ThemedText style={styles.name}>{name}</ThemedText>
        {detail ? (
          <ThemedText type="small" themeColor="textMuted">
            {detail}
          </ThemedText>
        ) : null}
      </View>

      {checkable && (
        <View
          style={[
            styles.checkbox,
            { borderColor: colors.primaryDark },
            checked && { backgroundColor: colors.primaryDark },
          ]}
        >
          {checked && <Ionicons name="checkmark" size={16} color={colors.textInverseOnPrimary} />}
        </View>
      )}
    </>
  );

  const rowStyle = [
    styles.row,
    !last && { borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: colors.border },
  ];

  if (!checkable) {
    return (
      <View style={rowStyle} accessible accessibilityLabel={detail ? `${name}, ${detail}` : name}>
        {content}
      </View>
    );
  }

  return (
    <Pressable
      accessibilityRole="checkbox"
      accessibilityLabel={name}
      accessibilityState={{ checked }}
      onPress={onToggle}
      style={({ pressed }) => [rowStyle, pressed && { opacity: 0.6 }]}
    >
      {content}
    </Pressable>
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
      alignItems: 'center',
      gap: ms(14),
      paddingVertical: ms(8),
    },
    thumb: {
      width: ms(56),
      height: ms(56),
      borderRadius: ms(12),
      alignItems: 'center',
      justifyContent: 'center',
      overflow: 'hidden',
    },
    emoji: {
      fontSize: ms(28),
    },
    body: {
      flex: 1,
      gap: 2,
    },
    name: {
      fontSize: 15,
      lineHeight: 20,
      fontFamily: Fonts.semiBold,
    },
    checkbox: {
      width: ms(24),
      height: ms(24),
      borderRadius: ms(6),
      borderWidth: 1.5,
      alignItems: 'center',
      justifyContent: 'center',
    },
  });
