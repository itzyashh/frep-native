import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/ThemedText';
import { Fonts } from '@/constants/Fonts';
import { useThemeColors } from '@/hooks/useThemeColors';

type DetailSectionProps = {
  title: string;
  /** Shown in a dark badge after the title, e.g. the number of ingredients. */
  count?: number;
  children: ReactNode;
};

/** Titled block on the dish detail sheet, with a divider above it. */
export function DetailSection({ title, count, children }: DetailSectionProps) {
  const colors = useThemeColors();

  return (
    <View style={[styles.section, { borderTopColor: colors.border }]}>
      <View style={styles.header} accessibilityRole="header">
        <ThemedText style={styles.title}>{title}</ThemedText>
        {count != null && (
          <View style={[styles.badge, { backgroundColor: colors.text }]}>
            <ThemedText type="smallBold" themeColor="textInverse" style={styles.badgeText}>
              {count}
            </ThemedText>
          </View>
        )}
      </View>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    borderTopWidth: StyleSheet.hairlineWidth,
    paddingTop: 24,
    gap: 8,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 4,
  },
  title: {
    fontSize: 20,
    lineHeight: 26,
    fontFamily: Fonts.semiBold,
  },
  badge: {
    minWidth: 24,
    height: 20,
    paddingHorizontal: 6,
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeText: {
    fontSize: 11,
  },
});
