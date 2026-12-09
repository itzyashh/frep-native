import Ionicons from '@expo/vector-icons/Ionicons';
import { Fragment } from 'react';
import { StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/ThemedText';
import { Fonts } from '@/constants/Fonts';
import { useThemeColors } from '@/hooks/useThemeColors';

/** e.g. 4 -> "4m", 75 -> "1h 15m", 0 -> "None". */
function formatMinutes(minutes: number): string {
  if (minutes <= 0) return 'None';
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  if (h === 0) return `${m}m`;
  return m === 0 ? `${h}h` : `${h}h ${m}m`;
}

type DishStatsProps = {
  prepMinutes: number;
  cookMinutes: number;
  rating?: number;
};

/** Prep / Cook / Rating card. */
export function DishStats({ prepMinutes, cookMinutes, rating }: DishStatsProps) {
  const colors = useThemeColors();

  const stats = [
    { label: 'Prep', value: formatMinutes(prepMinutes), a11y: `Prep time ${formatMinutes(prepMinutes)}` },
    { label: 'Cook', value: formatMinutes(cookMinutes), a11y: `Cook time ${formatMinutes(cookMinutes)}` },
    {
      label: 'Rating',
      value: rating != null ? rating.toFixed(1) : 'New',
      a11y: rating != null ? `Rated ${rating.toFixed(1)}` : 'Not rated yet',
      star: rating != null,
    },
  ];

  return (
    <View style={[styles.card, { borderColor: colors.border, backgroundColor: colors.surface }]}>
      {stats.map((stat, i) => (
        <Fragment key={stat.label}>
          {i > 0 && <View style={[styles.divider, { backgroundColor: colors.border }]} />}
          <View style={styles.stat} accessible accessibilityLabel={stat.a11y}>
            <ThemedText type="small" themeColor="textSecondary">
              {stat.label}
            </ThemedText>
            <View style={styles.valueRow}>
              <ThemedText style={styles.value}>{stat.value}</ThemedText>
              {stat.star && <Ionicons name="star" size={13} color={colors.star} />}
            </View>
          </View>
        </Fragment>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 14,
    paddingVertical: 14,
  },
  stat: {
    flex: 1,
    alignItems: 'center',
    gap: 4,
  },
  divider: {
    width: StyleSheet.hairlineWidth,
    alignSelf: 'stretch',
  },
  valueRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  value: {
    fontSize: 16,
    lineHeight: 22,
    fontFamily: Fonts.semiBold,
  },
});
