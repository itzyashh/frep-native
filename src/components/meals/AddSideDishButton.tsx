import Ionicons from '@expo/vector-icons/Ionicons';
import { useMemo } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/ThemedText';
import { useThemeColors } from '@/hooks/useThemeColors';
import { useMetrics, type Metrics } from '@/utils/metrics';

export function AddSideDishButton({ onPress }: { onPress?: () => void }) {
  const colors = useThemeColors();
  const styles = useStyles();

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel="Add side dish or accompaniment"
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        { backgroundColor: colors.surface, borderColor: colors.dashedBorder },
        pressed && { opacity: 0.7 },
      ]}
    >
      <View style={[styles.plus, { backgroundColor: colors.primarySoft }]}>
        <Ionicons name="add" size={18} color={colors.primaryText} />
      </View>
      <ThemedText themeColor="textSecondary">Add side dish or accompaniment</ThemedText>
    </Pressable>
  );
}

function useStyles() {
  const { ms } = useMetrics();
  return useMemo(() => createStyles(ms), [ms]);
}

const createStyles = (ms: Metrics['ms']) =>
  StyleSheet.create({
    button: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: ms(10),
      minHeight: ms(56),
      borderRadius: ms(14),
      borderWidth: 1.5,
      borderStyle: 'dashed',
    },
    plus: {
      width: ms(28),
      height: ms(28),
      borderRadius: ms(14),
      alignItems: 'center',
      justifyContent: 'center',
    },
  });
