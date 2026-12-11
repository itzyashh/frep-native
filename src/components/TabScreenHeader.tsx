import { StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/ThemedText';
import { Fonts } from '@/constants/Fonts';

/** Large bold screen title with an optional grey line under it, e.g. "Pantry / Your kitchen at a glance". */
export function TabScreenHeader({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <View style={styles.container}>
      <ThemedText accessibilityRole="header" style={styles.title}>
        {title}
      </ThemedText>
      {subtitle ? (
        <ThemedText type="subtitle" themeColor="textSecondary">
          {subtitle}
        </ThemedText>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { paddingHorizontal: 16, paddingVertical: 8, gap: 2 },
  title: { fontSize: 28, lineHeight: 34, fontFamily: Fonts.bold },
});
