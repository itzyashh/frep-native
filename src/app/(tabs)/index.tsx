import { useMemo, useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { GradientBackground } from '@/components/GradientBackground';
import { DayPicker } from '@/components/home/DayPicker';
import { HomeHeader } from '@/components/home/HomeHeader';
import { MealSection } from '@/components/meals/MealSection';
import { QUICK_ACTION_FAB_CLEARANCE, QuickActionFab } from '@/components/meals/QuickActionFab';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { mockMeals } from '@/data/mockMeals';
import { cycleTabBarStyle, useTabBarStyle } from '@/state/tabBarStyle';
import type { MealStatus } from '@/types/meals';
import { addDays, formatLongDate, getWeekDays, startOfDay, startOfWeek, toDateKey } from '@/utils/date';

export default function HomeScreen() {
  const insets = useSafeAreaInsets();
  const tabBarStyle = useTabBarStyle();
  const fabClearance =
    tabBarStyle === 'floating'
      ? QUICK_ACTION_FAB_CLEARANCE.corner
      : tabBarStyle === 'centered'
        ? QUICK_ACTION_FAB_CLEARANCE.center
        : 0;
  const [selectedDate, setSelectedDate] = useState(() => startOfDay(new Date()));
  const [weekStart, setWeekStart] = useState(() => startOfWeek(new Date()));
  const [favorites, setFavorites] = useState<ReadonlySet<string>>(() => new Set());
  // Keyed by `${dateKey}:${mealId}` so each day keeps its own status.
  const [statuses, setStatuses] = useState<Record<string, MealStatus>>({});
  const [scrolled, setScrolled] = useState(false);

  // TODO: replace with real data (days that still have meals to log).
  const markedDates = useMemo(
    () => new Set(getWeekDays(weekStart).filter((_, i) => i !== 1 && i !== 6).map(toDateKey)),
    [weekStart],
  );

  const changeWeek = (offset: number) => {
    setWeekStart(addDays(weekStart, offset * 7));
    setSelectedDate((date) => addDays(date, offset * 7));
  };

  const toggleFavorite = (dishId: string) =>
    setFavorites((prev) => {
      const next = new Set(prev);
      if (next.has(dishId)) next.delete(dishId);
      else next.add(dishId);
      return next;
    });

  const dateKey = toDateKey(selectedDate);

  return (
    <ThemedView style={styles.container}>
      {/* Fixed gradient behind the scrolling content. */}
      <GradientBackground />

      {/* Pinned header: draws the same gradient (aligned at top: 0) so content scrolls underneath it. */}
      <View style={[styles.pinned, scrolled && styles.pinnedShadow]}>
        <View style={[styles.pinnedInner, { paddingTop: insets.top }]}>
          <GradientBackground />
          {/* Long-press Menu switches tab bar style while we compare the three layouts. */}
          <HomeHeader onMenuLongPress={cycleTabBarStyle} />
          <View style={styles.dayPicker}>
            <DayPicker
              weekStart={weekStart}
              selectedDate={selectedDate}
              onSelectDate={setSelectedDate}
              onPrevWeek={() => changeWeek(-1)}
              onNextWeek={() => changeWeek(1)}
              markedDates={markedDates}
            />
          </View>
          <ThemedText type="subtitle" style={styles.selectedDate}>
            {formatLongDate(selectedDate)}
          </ThemedText>
        </View>
      </View>

      <ScrollView
        contentContainerStyle={{ paddingBottom: 24 + fabClearance }}
        // iOS: insets content for the floating native tab bar.
        contentInsetAdjustmentBehavior="automatic"
        showsVerticalScrollIndicator={false}
        scrollEventThrottle={16}
        onScroll={(e) => {
          const isScrolled = e.nativeEvent.contentOffset.y > 4;
          if (isScrolled !== scrolled) setScrolled(isScrolled);
        }}
      >

        <View style={styles.meals}>
          {mockMeals.map((meal) => (
            <MealSection
              key={meal.id}
              meal={meal}
              status={statuses[`${dateKey}:${meal.id}`] ?? 'planned'}
              onStatusChange={(status) => setStatuses((prev) => ({ ...prev, [`${dateKey}:${meal.id}`]: status }))}
              isFavorite={(id) => favorites.has(id)}
              onToggleFavorite={toggleFavorite}
            />
          ))}
        </View>
      </ScrollView>

      {/* TODO: wire to the real quick action. */}
      {tabBarStyle === 'floating' && <QuickActionFab placement="corner" />}
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  pinned: {
    zIndex: 1,
  },
  pinnedShadow: {
    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.08)',
  },
  pinnedInner: {
    overflow: 'hidden',
    paddingBottom: 12,
  },
  dayPicker: {
    marginTop: 16,
  },
  selectedDate: {
    marginTop: 20,
    paddingHorizontal: 16,
  },
  meals: {
    marginTop: 8,
    paddingHorizontal: 16,
    gap: 32,
  },
});
