import Ionicons from '@expo/vector-icons/Ionicons';
import { Pressable, StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/ThemedText';
import { useThemeColors } from '@/hooks/useThemeColors';

/** Green banner inviting the user to add their own recipe. */
export function CreateRecipeCard({ onPress }: { onPress?: () => void }) {
  const colors = useThemeColors();

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel="Create your own recipe"
      accessibilityHint="Build your own digital cookbook"
      onPress={onPress}
      style={({ pressed }) => [
        styles.card,
        { backgroundColor: colors.primaryLight, borderColor: colors.primaryBorder },
        pressed && styles.pressed,
      ]}
    >
      <View style={[styles.icon, { backgroundColor: colors.primaryDark }]}>
        <Ionicons name="add" size={28} color={colors.textInverseOnPrimary} />
      </View>
      <View style={styles.text}>
        <ThemedText type="heading">Create your own recipe</ThemedText>
        <ThemedText themeColor="textSecondary">Build your own digital cookbook and never lose a family recipe</ThemedText>
      </View>
      <Ionicons name="chevron-forward" size={20} color={colors.primaryDark} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    padding: 14,
    borderRadius: 18,
    borderWidth: 1,
  },
  icon: { width: 48, height: 48, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  text: { flex: 1, gap: 2 },
  pressed: { opacity: 0.8 },
});
