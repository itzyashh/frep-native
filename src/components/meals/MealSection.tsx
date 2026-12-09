import { StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/ThemedText';
import { useThemeColors } from '@/hooks/useThemeColors';
import type { Dish, Meal, MealStatus } from '@/types/meals';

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
  /** The ⋯ button on a main or side dish. */
  onDishMore?: (dish: Dish) => void;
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
  onDishMore,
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
        href={dishHref(meal.main.id)}
        reminder={meal.reminder}
        isFavorite={isFavorite(meal.main.id)}
        onToggleFavorite={() => onToggleFavorite(meal.main.id)}
        onMorePress={onDishMore && (() => onDishMore(meal.main))}
      />

      {meal.sides.map((dish) => (
        <SideDishCard
          key={dish.id}
          dish={dish}
          href={dishHref(dish.id)}
          onMorePress={onDishMore && (() => onDishMore(dish))}
        />
      ))}

      {meal.sides.length < maxSides && <AddSideDishButton onPress={onAddSideDish} />}

      <MealActions status={status} onSkip={() => toggle('skipped')} onMarkEaten={() => toggle('eaten')} />
    </View>
  );
}

function dishHref(id: string) {
  return { pathname: '/dish/[id]', params: { id } } as const;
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
