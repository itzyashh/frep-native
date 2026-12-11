import Ionicons from '@expo/vector-icons/Ionicons';
import { useMemo, useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';

import { GradientBackground } from '@/components/GradientBackground';
import { CreateRecipeCard } from '@/components/recipes/CreateRecipeCard';
import { FilterChip, QuickPickCard } from '@/components/recipes/RecipeFilters';
import { RecipeListCard } from '@/components/recipes/RecipeListCard';
import { shareRecipe } from '@/components/recipes/RecipeMeta';
import { RecipeSearchField } from '@/components/recipes/RecipeSearchField';
import { TopRatedCard } from '@/components/recipes/TopRatedCard';
import { TabScreenHeader } from '@/components/TabScreenHeader';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { Fonts } from '@/constants/Fonts';
import { matchesFilter, mockRecipes, RECIPE_CATALOGUE_SIZE } from '@/data/mockRecipes';
import { useTabBarClearance } from '@/hooks/useTabBarClearance';
import { useThemeColors } from '@/hooks/useThemeColors';
import { useFavoritesStore } from '@/state/favorites';
import type { Recipe, RecipeFilter } from '@/types/recipes';
import { useMetrics } from '@/utils/metrics';

const CHIPS: { key: RecipeFilter; label: string }[] = [
  { key: 'veg', label: 'Veg' },
  { key: 'highProtein', label: 'High Protein' },
  { key: 'highFibre', label: 'High Fibre' },
  { key: 'lowCalorie', label: 'Low Calorie' },
];

const QUICK_PICKS: { key: RecipeFilter; label: string; description: string }[] = [
  { key: 'quick', label: 'Quick recipes', description: 'Ready in under 30 minutes.' },
  { key: 'recovery', label: 'Recovery recipes', description: "For when you're unwell." },
];

const TOP_RATED = [...mockRecipes]
  .filter((r) => r.rating != null)
  .sort((a, b) => (b.rating ?? 0) - (a.rating ?? 0))
  .slice(0, 5);

export default function RecipesScreen() {
  const colors = useThemeColors();
  const { width } = useMetrics();
  const bottomClearance = useTabBarClearance();
  const favorites = useFavoritesStore((s) => s.ids);
  const toggleFavorite = useFavoritesStore((s) => s.toggle);
  const [query, setQuery] = useState('');
  const [filters, setFilters] = useState<ReadonlySet<RecipeFilter>>(() => new Set());

  // Two cards in view with the next one peeking in.
  const topRatedWidth = Math.round((width - 16 - 12) / 2.1);
  const searching = query.trim().length > 0;

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return mockRecipes.filter(
      (r) =>
        (!q || r.name.toLowerCase().includes(q) || r.cuisine.toLowerCase().includes(q)) &&
        [...filters].every((f) => matchesFilter(r, f)),
    );
  }, [query, filters]);

  const toggleFilter = (key: RecipeFilter) =>
    setFilters((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });

  // TODO: open the "add to plan" picker (day + meal).
  const addToPlan = (_recipe: Recipe) => {};

  return (
    <ThemedView style={styles.container}>
      <GradientBackground />
      <ScrollView
        contentContainerStyle={{ paddingTop: 8, paddingBottom: 24 + bottomClearance }}
        contentInsetAdjustmentBehavior="automatic"
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
        showsVerticalScrollIndicator={false}
      >
        <TabScreenHeader title="Recipes" />

        <View style={[styles.padded, styles.search]}>
          <RecipeSearchField value={query} onChangeText={setQuery} placeholder={`Search ${RECIPE_CATALOGUE_SIZE} recipes...`} />
        </View>

        {!searching && (
          <>
            <View style={[styles.padded, styles.block]}>
              {/* TODO: open the recipe editor. */}
              <CreateRecipeCard />
            </View>

            <View style={styles.block}>
              <View style={[styles.padded, styles.sectionHeader]}>
                <Ionicons name="flame-outline" size={20} color={colors.primary} />
                <ThemedText style={styles.sectionTitle}>Top rated</ThemedText>
              </View>
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.carousel}
                decelerationRate="fast"
                snapToInterval={topRatedWidth + 12}
              >
                {TOP_RATED.map((recipe) => (
                  <TopRatedCard
                    key={recipe.id}
                    recipe={recipe}
                    width={topRatedWidth}
                    isFavorite={favorites.has(recipe.id)}
                    onToggleFavorite={() => toggleFavorite(recipe.id)}
                    onShare={() => shareRecipe(recipe)}
                    onAdd={() => addToPlan(recipe)}
                  />
                ))}
              </ScrollView>
            </View>

            <View style={styles.block}>
              <ThemedText style={[styles.sectionTitle, styles.padded]}>Quick picks for any situation</ThemedText>
              <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.carousel}>
                {QUICK_PICKS.map((pick) => (
                  <QuickPickCard
                    key={pick.key}
                    label={pick.label}
                    description={pick.description}
                    selected={filters.has(pick.key)}
                    onPress={() => toggleFilter(pick.key)}
                  />
                ))}
              </ScrollView>
            </View>
          </>
        )}

        <View style={styles.block}>
          <View style={[styles.padded, styles.sectionHeader]}>
            <ThemedText style={styles.sectionTitle}>{searching ? 'Results' : 'All recipes'}</ThemedText>
            <ThemedText type="subtitle" themeColor="textMuted">
              {searching || filters.size > 0 ? results.length : RECIPE_CATALOGUE_SIZE}
            </ThemedText>
          </View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chips}>
            {CHIPS.map((chip) => (
              <FilterChip
                key={chip.key}
                label={chip.label}
                selected={filters.has(chip.key)}
                onPress={() => toggleFilter(chip.key)}
              />
            ))}
          </ScrollView>

          <View style={[styles.padded, styles.list]}>
            {results.map((recipe) => (
              <RecipeListCard
                key={recipe.id}
                recipe={recipe}
                isFavorite={favorites.has(recipe.id)}
                onToggleFavorite={() => toggleFavorite(recipe.id)}
                onShare={() => shareRecipe(recipe)}
                onAdd={() => addToPlan(recipe)}
              />
            ))}
            {results.length === 0 && (
              <View style={styles.empty}>
                <Ionicons name="search-outline" size={32} color={colors.textMuted} />
                <ThemedText themeColor="textSecondary" style={styles.emptyText}>
                  No recipes match. Try another search or clear a filter.
                </ThemedText>
              </View>
            )}
          </View>
        </View>
      </ScrollView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  padded: { paddingHorizontal: 16 },
  search: { marginTop: 8 },
  block: { marginTop: 24, gap: 12 },
  sectionHeader: { flexDirection: 'row', alignItems: 'baseline', gap: 8 },
  sectionTitle: { fontSize: 20, lineHeight: 26, fontFamily: Fonts.bold },
  carousel: { paddingHorizontal: 16, gap: 12 },
  chips: { paddingHorizontal: 16, gap: 8 },
  list: { gap: 16, marginTop: 4 },
  empty: { alignItems: 'center', gap: 8, paddingVertical: 32 },
  emptyText: { textAlign: 'center' },
});
