import { router } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/ThemedText';
import { useThemeColors } from '@/hooks/useThemeColors';
import type { Meal, MealStatus } from '@/types/meals';

import { AddSideDishButton } from './AddSideDishButton';
import { MainDishCard } from './MainDishCard';
import { MealActions } from './MealActions';
import { SideDishCard } from './SideDishCard';

type MealSectionProps = {
  meal: Meal;
  status: MealStatus;
  isFavorite: (dishId: string) => boolean;
  onToggleFavorite: (dishId: string) => void;
  onStatusChange: (status: MealStatus) => void;
  onAddSideDish?: () => void;
  /** Max side dishes; the "add" button hides once reached. */
  maxSides?: number;
};

export function MealSection({
  meal,
  status,
  isFavorite,
  onToggleFavorite,
  onStatusChange,
  onAddSideDish,
  maxSides = 3,
}: MealSectionProps) {
  const colors = useThemeColors();
  const toggle = (next: MealStatus) => onStatusChange(status === next ? 'planned' : next);

  return (
    <View style={styles.section}>
      <View style={styles.header} accessibilityRole="header">
        <ThemedText type="sectionLabel">{meal.type}</ThemedText>
        <View style={[styles.line, { backgroundColor: colors.divider }]} />
      </View>

      <MainDishCard
        dish={meal.main}
        onPress={() => openDish(meal.main.id)}
        reminder={meal.reminder}
        isFavorite={isFavorite(meal.main.id)}
        onToggleFavorite={() => onToggleFavorite(meal.main.id)}
      />

      {meal.sides.map((dish) => (
        <SideDishCard key={dish.id} dish={dish} onPress={() => openDish(dish.id)} />
      ))}

      {meal.sides.length < maxSides && <AddSideDishButton onPress={onAddSideDish} />}

      <MealActions status={status} onSkip={() => toggle('skipped')} onMarkEaten={() => toggle('eaten')} />
    </View>
  );
}

function openDish(id: string) {
  router.push({ pathname: '/dish/[id]', params: { id } });
}

const styles = StyleSheet.create({
  section: {
    gap: 10,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 2,
  },
  line: {
    flex: 1,
    height: StyleSheet.hairlineWidth,
  },
});
