import Ionicons from '@expo/vector-icons/Ionicons';
import { Fragment } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/ThemedText';
import { useThemeColors } from '@/hooks/useThemeColors';

type IconName = React.ComponentProps<typeof Ionicons>['name'];

export type SettingsRow = {
  icon: IconName;
  title: string;
  subtitle?: string;
  /** Current value shown in green on the right. */
  value?: string;
  onPress?: () => void;
};

/** Uppercase section label above a white card of tappable rows. */
export function SettingsGroup({ label, rows }: { label: string; rows: SettingsRow[] }) {
  const colors = useThemeColors();

  return (
    <View style={styles.group}>
      <ThemedText type="sectionLabel" style={styles.label}>
        {label}
      </ThemedText>
      <View style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}>
        {rows.map((row, i) => (
          <Fragment key={row.title}>
            {i > 0 && <View style={[styles.divider, { backgroundColor: colors.border }]} />}
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={row.value ? `${row.title}, ${row.value}` : row.title}
              onPress={row.onPress}
              style={({ pressed }) => [styles.row, pressed && { opacity: 0.6 }]}
            >
              <View style={[styles.iconBox, { backgroundColor: colors.primaryLight }]}>
                <Ionicons name={row.icon} size={20} color={colors.primaryDark} />
              </View>
              <View style={styles.text}>
                <ThemedText type="heading" numberOfLines={1}>
                  {row.title}
                </ThemedText>
                {row.subtitle ? (
                  <ThemedText type="small" themeColor="textSecondary" numberOfLines={1}>
                    {row.subtitle}
                  </ThemedText>
                ) : null}
              </View>
              {row.value ? (
                <ThemedText type="link" numberOfLines={1} style={styles.value}>
                  {row.value}
                </ThemedText>
              ) : null}
              <Ionicons name="chevron-forward" size={16} color={colors.textMuted} />
            </Pressable>
          </Fragment>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  group: { gap: 8 },
  label: { paddingHorizontal: 4 },
  card: { borderRadius: 20, borderWidth: StyleSheet.hairlineWidth, overflow: 'hidden' },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 14, paddingVertical: 12 },
  divider: { height: StyleSheet.hairlineWidth, marginLeft: 14 + 40 + 12 },
  iconBox: { width: 40, height: 40, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  text: { flex: 1 },
  value: { flexShrink: 1, maxWidth: '45%' },
});
