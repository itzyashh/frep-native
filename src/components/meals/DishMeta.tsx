import Ionicons from '@expo/vector-icons/Ionicons';
import { Pressable, StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/ThemedText';
import { useThemeColors } from '@/hooks/useThemeColors';

/** Star + rating, e.g. "★ 4.9". */
export function Rating({ value, size = 'small' }: { value: number; size?: 'small' | 'large' }) {
  const colors = useThemeColors();
  const large = size === 'large';

  return (
    <View style={styles.row} accessible accessibilityLabel={`Rated ${value.toFixed(1)}`}>
      <Ionicons name="star" size={large ? 16 : 12} color={colors.star} />
      <ThemedText
        type={large ? 'default' : 'small'}
        themeColor={large ? 'text' : 'textSecondary'}
      >
        {value.toFixed(1)}
      </ThemedText>
    </View>
  );
}

/** Small yellow clock shown next to dishes that need prep. */
export function PrepClock() {
  const colors = useThemeColors();
  return <Ionicons name="time-outline" size={14} color={colors.highlight} accessibilityLabel="Needs prep" />;
}

export function TagList({ tags }: { tags: string[] }) {
  const colors = useThemeColors();
  if (tags.length === 0) return null;

  return (
    <View style={styles.tags}>
      {tags.map((tag) => (
        <View key={tag} style={[styles.tag, { backgroundColor: colors.tagBackground }]}>
          <ThemedText type="small" themeColor="tagText" style={styles.tagText}>
            {tag}
          </ThemedText>
        </View>
      ))}
    </View>
  );
}

/** "•••" overflow button. */
export function MoreButton({ onPress, label }: { onPress?: () => void; label: string }) {
  const colors = useThemeColors();

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`More options for ${label}`}
      onPress={onPress}
      hitSlop={10}
      style={({ pressed }) => [styles.more, pressed && { opacity: 0.5 }]}
    >
      <Ionicons name="ellipsis-horizontal" size={20} color={colors.textSecondary} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  tags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  tag: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 999,
  },
  tagText: {
    fontSize: 11,
  },
  more: {
    padding: 4,
  },
});
