import { useMemo } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/ThemedText';
import { useThemeColors } from '@/hooks/useThemeColors';
import type { Dish } from '@/types/meals';
import { useMetrics, type Metrics } from '@/utils/metrics';

import { DietMarker } from './DietMarker';
import { DishImage } from './DishImage';
import { MoreButton, PrepClock, Rating, TagList } from './DishMeta';

type SideDishCardProps = {
  dish: Dish;
  /** Opens the dish detail. */
  onPress?: () => void;
  onMorePress?: () => void;
};

export function SideDishCard({ dish, onPress, onMorePress }: SideDishCardProps) {
  const colors = useThemeColors();
  const styles = useStyles();
  const showMetaRow = dish.rating != null || dish.needsPrep;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityHint="Opens dish details"
      onPress={onPress}
      style={({ pressed }) => [
        styles.card,
        { backgroundColor: colors.surface, borderColor: dish.needsPrep ? colors.highlight : colors.surface },
        pressed && { opacity: 0.85 },
      ]}
    >
      <View>
        <DishImage source={dish.image} style={styles.thumb} iconSize={22} />
        <View style={styles.marker}>
          <DietMarker diet={dish.diet} size={16} />
        </View>
      </View>

      <View style={styles.body}>
        <ThemedText numberOfLines={2}>{dish.name}</ThemedText>
        {showMetaRow && (
          <View style={styles.metaRow}>
            {dish.rating != null && <Rating value={dish.rating} />}
            {dish.needsPrep && <PrepClock />}
          </View>
        )}
        <TagList tags={dish.tags} />
      </View>

      <MoreButton label={dish.name} onPress={onMorePress} />
    </Pressable>
  );
}

function useStyles() {
  const { ms } = useMetrics();
  return useMemo(() => createStyles(ms), [ms]);
}

const createStyles = (ms: Metrics['ms']) =>
  StyleSheet.create({
    card: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: ms(12),
      padding: ms(8),
      paddingRight: ms(12),
      borderRadius: ms(14),
      borderWidth: 2,
    },
    thumb: {
      width: ms(64),
      height: ms(64),
      borderRadius: ms(10),
    },
    marker: {
      position: 'absolute',
      top: ms(4),
      left: ms(4),
    },
    body: {
      flex: 1,
      gap: ms(4),
    },
    metaRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 6,
    },
  });
