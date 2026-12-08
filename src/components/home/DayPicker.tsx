import Ionicons from '@expo/vector-icons/Ionicons';
import { useMemo } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/ThemedText';
import { Fonts } from '@/constants/Fonts';
import { useThemeColors } from '@/hooks/useThemeColors';
import { getWeekDays, isSameDay, startOfDay, toDateKey, weekdayInitial } from '@/utils/date';
import { useMetrics, type Metrics } from '@/utils/metrics';

type DayPickerProps = {
  /** Monday of the week to show. */
  weekStart: Date;
  selectedDate: Date;
  onSelectDate: (date: Date) => void;
  onPrevWeek: () => void;
  onNextWeek: () => void;
  /** Date keys (see `toDateKey`) that show the clock badge, e.g. days with meals still to log. */
  markedDates?: ReadonlySet<string>;
};

export function DayPicker({
  weekStart,
  selectedDate,
  onSelectDate,
  onPrevWeek,
  onNextWeek,
  markedDates,
}: DayPickerProps) {
  const colors = useThemeColors();
  const styles = useStyles();
  const today = startOfDay(new Date());

  return (
    <View style={styles.row}>
      <ArrowButton direction="left" color={colors.text} onPress={onPrevWeek} />

      <View style={styles.days}>
        {getWeekDays(weekStart).map((date) => {
          const selected = isSameDay(date, selectedDate);
          const isPast = date < today;
          const textColor = selected ? colors.textInverseOnPrimary : isPast ? colors.textMuted : colors.text;

          return (
            <Pressable
              key={toDateKey(date)}
              accessibilityRole="button"
              accessibilityState={{ selected }}
              accessibilityLabel={date.toDateString()}
              onPress={() => onSelectDate(date)}
              style={[
                styles.day,
                selected
                  ? [styles.daySelected, { backgroundColor: colors.primary }]
                  : { backgroundColor: colors.surface, borderColor: colors.border },
              ]}
            >
              <ThemedText style={[styles.dayLetter, selected && styles.bold, { color: textColor }]}>
                {weekdayInitial(date)}
              </ThemedText>
              <ThemedText style={[styles.dayNumber, selected && styles.bold, { color: textColor }]}>
                {date.getDate()}
              </ThemedText>
              <View style={styles.badgeSlot}>
                {markedDates?.has(toDateKey(date)) && <ClockBadge />}
              </View>
            </Pressable>
          );
        })}
      </View>

      <ArrowButton direction="right" color={colors.text} onPress={onNextWeek} />
    </View>
  );
}

function ArrowButton({
  direction,
  color,
  onPress,
}: {
  direction: 'left' | 'right';
  color: string;
  onPress: () => void;
}) {
  const styles = useStyles();

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={direction === 'left' ? 'Previous week' : 'Next week'}
      onPress={onPress}
      hitSlop={8}
      style={({ pressed }) => [styles.arrow, pressed && styles.pressed]}
    >
      <Ionicons name={direction === 'left' ? 'caret-back' : 'caret-forward'} size={18} color={color} />
    </Pressable>
  );
}

/** Yellow circle with a clock icon. */
function ClockBadge() {
  const colors = useThemeColors();
  const styles = useStyles();
  const { ms } = useMetrics();

  return (
    <View style={[styles.badge, { backgroundColor: colors.accent }]}>
      <Ionicons name="time-outline" size={ms(13)} color={colors.badgeIcon} />
    </View>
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
      paddingHorizontal: 4,
    },
    arrow: {
      width: 32,
      height: 44,
      alignItems: 'center',
      justifyContent: 'center',
    },
    pressed: {
      opacity: 0.5,
    },
    days: {
      flex: 1,
      flexDirection: 'row',
      gap: ms(8),
    },
    day: {
      flex: 1,
      height: ms(80),
      borderRadius: 999,
      borderWidth: 1,
      alignItems: 'center',
      paddingTop: ms(12),
    },
    daySelected: {
      borderWidth: 0,
      boxShadow: '0 6px 12px rgba(110, 160, 40, 0.35)',
    },
    dayLetter: {
      fontSize: 12,
      lineHeight: 16,
    },
    dayNumber: {
      fontSize: 16,
      lineHeight: 22,
    },
    bold: {
      fontFamily: Fonts.bold,
    },
    badgeSlot: {
      height: ms(20),
      marginTop: ms(2),
      alignItems: 'center',
      justifyContent: 'center',
    },
    badge: {
      width: ms(18),
      height: ms(18),
      borderRadius: ms(9),
      alignItems: 'center',
      justifyContent: 'center',
    },
  });
