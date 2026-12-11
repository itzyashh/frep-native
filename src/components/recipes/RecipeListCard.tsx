import Ionicons from '@expo/vector-icons/Ionicons';
import { Link } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';

import { ZoomSourceImage } from '@/components/meals/ZoomSourceImage';
import { PressableCard } from '@/components/PressableCard';
import { ThemedText } from '@/components/ThemedText';
import { useThemeColors } from '@/hooks/useThemeColors';
import type { Recipe } from '@/types/recipes';

import { CuisineRow, StatsRow } from './RecipeMeta';

type RecipeListCardProps = {
  recipe: Recipe;
  isFavorite: boolean;
  onToggleFavorite: () => void;
  onShare: () => void;
  onAdd: () => void;
};

/** Row card in "All recipes": photo + details, then a Share | Save | Add footer. */
export function RecipeListCard({ recipe, isFavorite, onToggleFavorite, onShare, onAdd }: RecipeListCardProps) {
  const colors = useThemeColors();

  return (
    <View style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}>
      <Link href={{ pathname: '/dish/[id]', params: { id: recipe.id } }} asChild>
        <PressableCard accessibilityRole="button" accessibilityHint="Opens recipe details" style={styles.top}>
          <ZoomSourceImage source={recipe.image} style={styles.image} iconSize={32} />
          <View style={styles.info}>
            <ThemedText type="heading" numberOfLines={2}>
              {recipe.name}
            </ThemedText>
            <CuisineRow recipe={recipe} />
            <StatsRow recipe={recipe} showRating />
          </View>
        </PressableCard>
      </Link>

      <View style={[styles.footer, { borderTopColor: colors.border }]}>
        <FooterButton icon="share-social-outline" label="Share" a11yLabel={`Share ${recipe.name}`} onPress={onShare} />
        <View style={[styles.separator, { backgroundColor: colors.border }]} />
        <FooterButton
          icon={isFavorite ? 'heart' : 'heart-outline'}
          iconColor={isFavorite ? colors.error : undefined}
          label={isFavorite ? 'Saved' : 'Save'}
          a11yLabel={isFavorite ? `Remove ${recipe.name} from saved` : `Save ${recipe.name}`}
          onPress={onToggleFavorite}
        />
        <View style={[styles.separator, { backgroundColor: colors.border }]} />
        <FooterButton icon="add" label="Add" a11yLabel={`Add ${recipe.name} to plan`} onPress={onAdd} primary />
      </View>
    </View>
  );
}

type FooterButtonProps = {
  icon: React.ComponentProps<typeof Ionicons>['name'];
  label: string;
  a11yLabel: string;
  onPress: () => void;
  iconColor?: string;
  primary?: boolean;
};

function FooterButton({ icon, label, a11yLabel, onPress, iconColor, primary }: FooterButtonProps) {
  const colors = useThemeColors();
  const color = primary ? colors.primaryText : colors.text;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={a11yLabel}
      onPress={onPress}
      style={({ pressed }) => [styles.footerButton, pressed && styles.pressed]}
    >
      <Ionicons name={icon} size={18} color={iconColor ?? color} />
      <ThemedText type="link" style={{ color }}>
        {label}
      </ThemedText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: { borderRadius: 18, borderWidth: StyleSheet.hairlineWidth, overflow: 'hidden' },
  top: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 12 },
  image: { width: 92, height: 92, borderRadius: 12 },
  info: { flex: 1, gap: 6 },
  footer: { flexDirection: 'row', alignItems: 'stretch', borderTopWidth: StyleSheet.hairlineWidth },
  footerButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 12,
  },
  separator: { width: StyleSheet.hairlineWidth },
  pressed: { opacity: 0.6 },
});
