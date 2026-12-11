import Ionicons from '@expo/vector-icons/Ionicons';
import { Share, StyleSheet, View } from 'react-native';

import { DietMarker } from '@/components/meals/DietMarker';
import { ThemedText } from '@/components/ThemedText';
import { useThemeColors } from '@/hooks/useThemeColors';
import type { Recipe } from '@/types/recipes';

/** Opens the system share sheet for a recipe. TODO: share a deep link once there is one. */
export function shareRecipe(recipe: Recipe) {
  Share.share({ message: `${recipe.name} (${recipe.cuisine}, ${recipe.minutes} min) — found on Frep` }).catch(() => {});
}

export const formatKcal = (kcal: number) => `${Math.round(kcal * 100) / 100} kcal`;

/** Diet marker + cuisine, e.g. "▣ Kashmiri". */
export function CuisineRow({ recipe, large }: { recipe: Recipe; large?: boolean }) {
  return (
    <View style={styles.row}>
      <DietMarker diet={recipe.diet} size={large ? 18 : 16} />
      <ThemedText type={large ? 'default' : 'small'} themeColor="textSecondary" numberOfLines={1} style={styles.shrink}>
        {recipe.cuisine}
      </ThemedText>
    </View>
  );
}

/** Clock + minutes, flame + kcal, and optionally the rating. */
export function StatsRow({ recipe, showRating, large }: { recipe: Recipe; showRating?: boolean; large?: boolean }) {
  const colors = useThemeColors();
  const iconSize = large ? 16 : 13;
  const type = large ? 'default' : 'small';

  return (
    <View
      style={[styles.row, styles.stats]}
      accessible
      accessibilityLabel={`${recipe.minutes} minutes, ${formatKcal(recipe.kcal)}${
        showRating && recipe.rating != null ? `, rated ${recipe.rating.toFixed(1)}` : ''
      }`}
    >
      <View style={styles.row}>
        <Ionicons name="time-outline" size={iconSize} color={colors.textSecondary} />
        <ThemedText type={type} themeColor="textSecondary">
          {recipe.minutes}m
        </ThemedText>
      </View>
      <View style={styles.row}>
        <Ionicons name="flame-outline" size={iconSize} color={colors.textSecondary} />
        <ThemedText type={type} themeColor="textSecondary">
          {formatKcal(recipe.kcal)}
        </ThemedText>
      </View>
      {showRating && recipe.rating != null && <RatingText value={recipe.rating} large={large} />}
    </View>
  );
}

export function RatingText({ value, large }: { value: number; large?: boolean }) {
  const colors = useThemeColors();
  return (
    <View style={styles.row} accessible accessibilityLabel={`Rated ${value.toFixed(1)}`}>
      <Ionicons name="star" size={large ? 16 : 13} color={colors.star} />
      <ThemedText type={large ? 'default' : 'small'} themeColor="textSecondary">
        {value.toFixed(1)}
      </ThemedText>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  stats: { gap: 12, flexWrap: 'wrap' },
  shrink: { flexShrink: 1 },
});
