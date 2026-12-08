import { Pressable, StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/ThemedText';
import { Fonts } from '@/constants/Fonts';
import { useThemeColors } from '@/hooks/useThemeColors';
import { getWeekDays, isSameDay, startOfDay, toDateKey, weekdayInitial } from '@/utils/date';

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
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={direction === 'left' ? 'Previous week' : 'Next week'}
      onPress={onPress}
      hitSlop={8}
      style={({ pressed }) => [styles.arrow, pressed && styles.pressed]}
    >
      {/* CSS-border triangle */}
      <View
        style={[
          styles.triangle,
          direction === 'left'
            ? { borderRightWidth: 9, borderRightColor: color }
            : { borderLeftWidth: 9, borderLeftColor: color },
        ]}
      />
    </Pressable>
  );
}

/** Yellow circle with a small clock drawn from views. */
function ClockBadge() {
  const colors = useThemeColors();
  const ink = colors.badgeIcon;

  return (
    <View style={[styles.badge, { backgroundColor: colors.accent }]}>
      <View style={[styles.clockFace, { borderColor: ink }]}>
        <View style={[styles.clockHandHour, { backgroundColor: ink }]} />
        <View style={[styles.clockHandMinute, { backgroundColor: ink }]} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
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
  triangle: {
    width: 0,
    height: 0,
    borderTopWidth: 7,
    borderBottomWidth: 7,
    borderTopColor: 'transparent',
    borderBottomColor: 'transparent',
  },
  days: {
    flex: 1,
    flexDirection: 'row',
    gap: 8,
  },
  day: {
    flex: 1,
    height: 80,
    borderRadius: 999,
    borderWidth: 1,
    alignItems: 'center',
    paddingTop: 12,
  },
  daySelected: {
    borderWidth: 0,
    boxShadow: '0 6px 12px rgba(110, 160, 40, 0.35)',
  },
  dayLetter: {
    fontSize: 14,
    lineHeight: 18,
  },
  dayNumber: {
    fontSize: 20,
    lineHeight: 26,
  },
  bold: {
    fontFamily: Fonts.bold,
  },
  badgeSlot: {
    height: 20,
    marginTop: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badge: {
    width: 18,
    height: 18,
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
  },
  clockFace: {
    width: 10,
    height: 10,
    borderRadius: 5,
    borderWidth: 1.2,
  },
  clockHandHour: {
    position: 'absolute',
    left: 3.3,
    top: 1,
    width: 1.2,
    height: 3.2,
  },
  clockHandMinute: {
    position: 'absolute',
    left: 3.3,
    top: 3.6,
    width: 2.6,
    height: 1.2,
  },
});
