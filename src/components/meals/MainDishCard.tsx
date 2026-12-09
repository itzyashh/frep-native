import Ionicons from '@expo/vector-icons/Ionicons';
import { Link, type Href } from 'expo-router';
import { useMemo } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { PressableCard } from '@/components/PressableCard';
import { ThemedText } from '@/components/ThemedText';
import { useThemeColors } from '@/hooks/useThemeColors';
import type { Dish } from '@/types/meals';
import { useMetrics, type Metrics } from '@/utils/metrics';

import { DietMarker } from './DietMarker';
import { MoreButton, Rating, TagList } from './DishMeta';
import { ZoomSourceImage } from './ZoomSourceImage';

type MainDishCardProps = {
  dish: Dish;
  /** Yellow banner text above the photo, e.g. "Other, 1 h before". */
  reminder?: string;
  isFavorite: boolean;
  onToggleFavorite: () => void;
  /** Dish detail route; on iOS 18+ the photo zooms into it. */
  href: Href;
  onMorePress?: () => void;
};

export function MainDishCard({ dish, reminder, isFavorite, onToggleFavorite, href, onMorePress }: MainDishCardProps) {
  const colors = useThemeColors();
  const styles = useStyles();
  const highlighted = !!reminder || dish.needsPrep;

  return (
    <Link href={href} asChild>
      <PressableCard
        accessibilityRole="button"
        accessibilityHint="Opens dish details"
        style={StyleSheet.flatten([
          styles.card,
          { backgroundColor: colors.surface },
          highlighted && [styles.highlighted, { borderColor: colors.highlight }],
        ])}
      >
        {reminder && (
          <View style={[styles.reminder, { backgroundColor: colors.highlight }]}>
            <Ionicons
              name="time-outline"
              size={13}
              color={colors.highlightText}
              accessibilityElementsHidden
              importantForAccessibility="no"
            />
            <ThemedText type="smallBold" style={{ color: colors.highlightText }}>
              {reminder}
            </ThemedText>
          </View>
        )}

        <View>
          <ZoomSourceImage source={dish.image} style={styles.image} iconSize={48} />
          <View style={styles.marker}>
            <DietMarker diet={dish.diet} />
          </View>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={isFavorite ? `Remove ${dish.name} from favourites` : `Add ${dish.name} to favourites`}
            accessibilityState={{ selected: isFavorite }}
            onPress={onToggleFavorite}
            hitSlop={8}
            style={styles.heart}
          >
            <Ionicons
              name={isFavorite ? 'heart' : 'heart-outline'}
              size={28}
              color={isFavorite ? colors.error : colors.heart}
              style={styles.heartIcon}
            />
          </Pressable>
        </View>

        <View style={styles.body}>
          <View style={styles.titleRow}>
            <ThemedText type="heading" style={styles.title}>
              {dish.name}
            </ThemedText>
            {dish.rating != null && <Rating value={dish.rating} size="large" />}
          </View>
          <View style={styles.footerRow}>
            <TagList tags={dish.tags} />
            <MoreButton label={dish.name} onPress={onMorePress} />
          </View>
        </View>
      </PressableCard>
    </Link>
  );
}

function useStyles() {
  const { ms } = useMetrics();
  return useMemo(() => createStyles(ms), [ms]);
}

const createStyles = (ms: Metrics['ms']) =>
  StyleSheet.create({
    card: {
      borderRadius: ms(18),
      overflow: 'hidden',
    },
    highlighted: {
      borderWidth: 2,
    },
    reminder: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 4,
      paddingVertical: ms(4),
    },
    image: {
      width: '100%',
      aspectRatio: 2.1,
    },
    marker: {
      position: 'absolute',
      top: ms(12),
      left: ms(12),
    },
    heart: {
      position: 'absolute',
      top: ms(10),
      right: ms(12),
    },
    heartIcon: {
      textShadowColor: 'rgba(0, 0, 0, 0.35)',
      textShadowRadius: 6,
    },
    body: {
      paddingHorizontal: ms(14),
      paddingTop: ms(12),
      paddingBottom: ms(10),
      gap: ms(12),
    },
    titleRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 8,
    },
    title: {
      flex: 1,
    },
    footerRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
  });
