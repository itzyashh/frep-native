import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import type { ComponentProps } from 'react';
import { StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/ThemedText';
import type { ThemeColor } from '@/constants/Colors';
import { Fonts } from '@/constants/Fonts';
import { useThemeColors } from '@/hooks/useThemeColors';
import type { Nutrition } from '@/types/meals';

type IconName = ComponentProps<typeof MaterialCommunityIcons>['name'];

const ITEMS: { key: keyof Nutrition; label: string; unit: string; icon: IconName; color: ThemeColor }[] = [
  { key: 'calories', label: 'Calories', unit: 'cal', icon: 'fire', color: 'calories' },
  { key: 'protein', label: 'Protein', unit: 'g', icon: 'food-steak', color: 'protein' },
  { key: 'fat', label: 'Fat', unit: 'g', icon: 'water-outline', color: 'fat' },
  { key: 'carbs', label: 'Carbs', unit: 'g', icon: 'barley', color: 'carbs' },
];

/** Four tiles: calories, protein, fat, carbs. */
export function NutritionGrid({ nutrition }: { nutrition: Nutrition }) {
  const colors = useThemeColors();

  return (
    <View style={styles.grid}>
      {ITEMS.map((item) => {
        const value = `${nutrition[item.key]} ${item.unit}`;
        return (
          <View
            key={item.key}
            style={[styles.tile, { borderColor: colors.border, backgroundColor: colors.surface }]}
            accessible
            accessibilityLabel={`${item.label} ${value}`}
          >
            <MaterialCommunityIcons name={item.icon} size={22} color={colors[item.color]} />
            <View>
              <ThemedText type="small" themeColor="textSecondary" numberOfLines={1}>
                {item.label}
              </ThemedText>
              <ThemedText style={styles.value} numberOfLines={1} adjustsFontSizeToFit>
                {value}
              </ThemedText>
            </View>
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  grid: {
    flexDirection: 'row',
    gap: 8,
  },
  tile: {
    flex: 1,
    gap: 10,
    padding: 12,
    borderWidth: 1,
    borderRadius: 14,
  },
  value: {
    fontSize: 15,
    lineHeight: 20,
    fontFamily: Fonts.semiBold,
  },
});
