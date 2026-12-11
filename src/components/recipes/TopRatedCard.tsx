import Ionicons from '@expo/vector-icons/Ionicons';
import { Link } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';

import { ZoomSourceImage } from '@/components/meals/ZoomSourceImage';
import { PressableCard } from '@/components/PressableCard';
import { ThemedText } from '@/components/ThemedText';
import { useThemeColors } from '@/hooks/useThemeColors';
import type { Recipe } from '@/types/recipes';

import { CuisineRow, RatingText, StatsRow } from './RecipeMeta';

type TopRatedCardProps = {
  recipe: Recipe;
  width: number;
  isFavorite: boolean;
  onToggleFavorite: () => void;
  onShare: () => void;
  onAdd: () => void;
};

/** Photo card in the "Top rated" carousel, with share / save / add buttons on the right. */
export function TopRatedCard({ recipe, width, isFavorite, onToggleFavorite, onShare, onAdd }: TopRatedCardProps) {
  const colors = useThemeColors();

  return (
    <Link href={{ pathname: '/dish/[id]', params: { id: recipe.id } }} asChild>
      <PressableCard
        accessibilityRole="button"
        accessibilityHint="Opens recipe details"
        style={StyleSheet.flatten([styles.card, { width, backgroundColor: colors.surface, borderColor: colors.border }])}
      >
        <ZoomSourceImage source={recipe.image} style={styles.image} iconSize={40} />
        <View style={styles.body}>
          <View style={styles.info}>
            <ThemedText type="heading" numberOfLines={2} style={styles.title}>
              {recipe.name}
            </ThemedText>
            <CuisineRow recipe={recipe} />
            <StatsRow recipe={recipe} />
            {recipe.rating != null && <RatingText value={recipe.rating} />}
          </View>
          <View style={styles.actions}>
            <CircleButton icon="share-social-outline" label={`Share ${recipe.name}`} onPress={onShare} />
            <CircleButton
              icon={isFavorite ? 'heart' : 'heart-outline'}
              iconColor={isFavorite ? colors.error : undefined}
              label={isFavorite ? `Remove ${recipe.name} from saved` : `Save ${recipe.name}`}
              selected={isFavorite}
              onPress={onToggleFavorite}
            />
            <CircleButton icon="add" label={`Add ${recipe.name} to plan`} onPress={onAdd} primary />
          </View>
        </View>
      </PressableCard>
    </Link>
  );
}

type CircleButtonProps = {
  icon: React.ComponentProps<typeof Ionicons>['name'];
  label: string;
  onPress: () => void;
  iconColor?: string;
  selected?: boolean;
  primary?: boolean;
};

function CircleButton({ icon, label, onPress, iconColor, selected, primary }: CircleButtonProps) {
  const colors = useThemeColors();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={selected != null ? { selected } : undefined}
      onPress={onPress}
      hitSlop={4}
      style={({ pressed }) => [
        styles.circle,
        primary
          ? { backgroundColor: colors.primarySoft, borderColor: colors.primaryBorder }
          : { backgroundColor: colors.surface, borderColor: colors.border },
        pressed && styles.pressed,
      ]}
    >
      <Ionicons name={icon} size={primary ? 20 : 16} color={iconColor ?? (primary ? colors.primaryDark : colors.text)} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: { borderRadius: 18, borderWidth: StyleSheet.hairlineWidth, overflow: 'hidden' },
  image: { width: '100%', aspectRatio: 1.5 },
  body: { flexDirection: 'row', gap: 8, paddingLeft: 12, paddingRight: 10, paddingVertical: 10 },
  info: { flex: 1, gap: 6 },
  title: { fontSize: 15, lineHeight: 20 },
  actions: { gap: 8 },
  circle: {
    width: 30,
    height: 30,
    borderRadius: 15,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pressed: { opacity: 0.6 },
});
