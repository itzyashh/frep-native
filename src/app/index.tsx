import { useMemo, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { GradientBackground } from '@/components/GradientBackground';
import { DayPicker } from '@/components/home/DayPicker';
import { HomeHeader } from '@/components/home/HomeHeader';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { addDays, formatLongDate, getWeekDays, startOfDay, startOfWeek, toDateKey } from '@/utils/date';

export default function HomeScreen() {
  const insets = useSafeAreaInsets();
  const [selectedDate, setSelectedDate] = useState(() => startOfDay(new Date()));
  const [weekStart, setWeekStart] = useState(() => startOfWeek(new Date()));

  // TODO: replace with real data (days that still have meals to log).
  const markedDates = useMemo(
    () => new Set(getWeekDays(weekStart).filter((_, i) => i !== 1 && i !== 6).map(toDateKey)),
    [weekStart],
  );

  const changeWeek = (offset: number) => {
    const nextWeekStart = addDays(weekStart, offset * 7);
    setWeekStart(nextWeekStart);
    setSelectedDate((date) => addDays(date, offset * 7));
  };

  return (
    <ThemedView style={styles.container}>
      <GradientBackground />
      <View style={{ paddingTop: insets.top }}>
        <HomeHeader />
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
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  dayPicker: {
    marginTop: 16,
  },
  selectedDate: {
    marginTop: 24,
    paddingHorizontal: 16,
  },
});
