import Ionicons from '@expo/vector-icons/Ionicons';
import { Link, router, useLocalSearchParams } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useMemo, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import Animated, {
  Extrapolation,
  interpolate,
  useAnimatedReaction,
  useAnimatedScrollHandler,
  useAnimatedStyle,
  useSharedValue,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { scheduleOnRN } from 'react-native-worklets';

import { DetailSection } from '@/components/dish/DetailSection';
import { DishStats } from '@/components/dish/DishStats';
import { ExpandableText } from '@/components/dish/ExpandableText';
import { HeaderButton } from '@/components/dish/HeaderButton';
import { ItemRow } from '@/components/dish/ItemRow';
import { NutritionGrid } from '@/components/dish/NutritionGrid';
import { DIET_LABELS } from '@/components/meals/DietMarker';
import { DishImage } from '@/components/meals/DishImage';
import { ThemedText } from '@/components/ThemedText';
import { Fonts } from '@/constants/Fonts';
import { getDishWithDetail } from '@/data/mockDishDetails';
import { useThemeColors } from '@/hooks/useThemeColors';
import { useFavoritesStore } from '@/state/favorites';
import { useMetrics } from '@/utils/metrics';

/** How far the sheet's rounded top overlaps the photo. */
const SHEET_OVERLAP = 24;
const HEADER_BAR_HEIGHT = 56;

export default function DishDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const data = useMemo(() => (id ? getDishWithDetail(id) : undefined), [id]);
  const colors = useThemeColors();
  const insets = useSafeAreaInsets();
  const { width, ms } = useMetrics();
  // Selects one boolean, so toggling another dish doesn't re-render this screen.
  const isFavorite = useFavoritesStore((s) => !!data && s.ids.has(data.dish.id));
  const toggleFavorite = useFavoritesStore((s) => s.toggle);
  const [checkedEquipment, setCheckedEquipment] = useState<ReadonlySet<string>>(() => new Set());
  const [footerHeight, setFooterHeight] = useState(0);
  const [pastHero, setPastHero] = useState(false);

  const heroHeight = Math.round(width * 0.68);
  // Scroll offset at which the sheet's top reaches the bottom of the pinned header bar.
  const collapseAt = heroHeight - SHEET_OVERLAP - insets.top - HEADER_BAR_HEIGHT;

  const scrollY = useSharedValue(0);
  const onScroll = useAnimatedScrollHandler((e) => {
    scrollY.value = e.contentOffset.y;
  });

  // Status bar: light over the photo, theme default once the header bar is solid.
  useAnimatedReaction(
    () => scrollY.value > collapseAt,
    (past, prev) => {
      if (past !== prev) scheduleOnRN(setPastHero, past);
    },
  );

  // Parallax: the photo moves at half speed, and stretches from the top on pull-down.
  const heroStyle = useAnimatedStyle(() => ({
    transform: [
      { translateY: -scrollY.value / 2 },
      { scale: interpolate(scrollY.value, [-heroHeight, 0], [2, 1], Extrapolation.CLAMP) },
    ],
  }));

  const headerBarStyle = useAnimatedStyle(() => ({
    opacity: interpolate(scrollY.value, [collapseAt - 40, collapseAt], [0, 1], Extrapolation.CLAMP),
  }));

  if (!data) {
    return (
      <View style={[styles.screen, styles.notFound, { backgroundColor: colors.surface, paddingTop: insets.top }]}>
        <View style={[styles.headerButtons, { top: insets.top + 8 }]}>
          <HeaderButton icon="chevron-back" accessibilityLabel="Back" onPress={() => router.back()} />
        </View>
        <Ionicons name="restaurant-outline" size={48} color={colors.textMuted} />
        <ThemedText themeColor="textSecondary">We couldn&apos;t find this dish.</ThemedText>
      </View>
    );
  }

  const { dish, mealType, detail } = data;

  // TODO: open the step-by-step recipe once that screen exists.
  const openRecipe = () => {};

  const toggleEquipment = (name: string) =>
    setCheckedEquipment((prev) => {
      const next = new Set(prev);
      if (next.has(name)) next.delete(name);
      else next.add(name);
      return next;
    });

  return (
    <View style={[styles.screen, { backgroundColor: colors.surface }]}>
      <StatusBar style={pastHero ? 'auto' : 'light'} animated />

      {/* Photo, behind the scrolling sheet. */}
      <Animated.View style={[styles.hero, { height: heroHeight }, heroStyle]}>
        {/* Lands the zoom transition from the meal card's photo (iOS 18+). */}
        <Link.AppleZoomTarget>
          <DishImage source={dish.image} style={StyleSheet.absoluteFill} iconSize={64} />
        </Link.AppleZoomTarget>
        <View style={styles.heroScrim} pointerEvents="none" />
        <ThemedText
          type="small"
          style={[styles.disclaimer, { bottom: SHEET_OVERLAP + 10 }]}
          lightColor="#FFFFFF"
          darkColor="#FFFFFF"
        >
          Dish image is for representation. Final preparation may vary.
        </ThemedText>
      </Animated.View>

      <Animated.ScrollView
        onScroll={onScroll}
        scrollEventThrottle={16}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingTop: heroHeight - SHEET_OVERLAP, paddingBottom: footerHeight + 16 }}
      >
        <View style={[styles.sheet, { backgroundColor: colors.surface, paddingHorizontal: ms(20) }]}>
          <View style={[styles.grabber, { backgroundColor: colors.divider }]} />

          <View style={[styles.chip, { backgroundColor: colors.primaryLight }]}>
            <ThemedText type="smallBold" themeColor="primaryText" style={styles.capitalize}>
              {mealType}
            </ThemedText>
          </View>

          <View style={styles.titleRow}>
            <ThemedText style={styles.title} accessibilityRole="header">
              {dish.name}
            </ThemedText>
            {detail && (
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="View recipe"
                onPress={openRecipe}
                hitSlop={6}
                style={({ pressed }) => [
                  styles.recipeIcon,
                  { backgroundColor: colors.primaryLight, borderColor: colors.primaryBorder },
                  pressed && { opacity: 0.6 },
                ]}
              >
                <Ionicons name="document-text-outline" size={20} color={colors.primaryText} />
              </Pressable>
            )}
          </View>

          <View
            style={[
              styles.chip,
              styles.dietChip,
              { borderColor: { veg: colors.vegIndicator, egg: colors.eggIndicator, nonVeg: colors.nonVegIndicator }[dish.diet] },
            ]}
          >
            <ThemedText type="smallBold">{DIET_LABELS[dish.diet]}</ThemedText>
          </View>

          {detail ? (
            <>
              <View style={styles.description}>
                <ExpandableText>{detail.description}</ExpandableText>
              </View>

              <DishStats prepMinutes={detail.prepMinutes} cookMinutes={detail.cookMinutes} rating={dish.rating} />

              <View style={styles.sections}>
                <DetailSection title="Ingredients" count={detail.ingredients.length}>
                  <View>
                    {detail.ingredients.map((item, i) => (
                      <ItemRow
                        key={item.name}
                        name={item.name}
                        detail={item.quantity}
                        image={item.image}
                        emoji={item.emoji}
                        last={i === detail.ingredients.length - 1}
                      />
                    ))}
                  </View>
                </DetailSection>

                <DetailSection title="Equipment" count={detail.equipment.length}>
                  <View>
                    {detail.equipment.map((item, i) => (
                      <ItemRow
                        key={item.name}
                        name={item.name}
                        image={item.image}
                        emoji={item.emoji}
                        last={i === detail.equipment.length - 1}
                        checked={checkedEquipment.has(item.name)}
                        onToggle={() => toggleEquipment(item.name)}
                      />
                    ))}
                  </View>
                </DetailSection>

                <DetailSection title="Nutrition per serving">
                  <NutritionGrid nutrition={detail.nutrition} />
                </DetailSection>
              </View>
            </>
          ) : (
            <ThemedText themeColor="textSecondary" style={styles.description}>
              Recipe details for this dish are coming soon.
            </ThemedText>
          )}
        </View>
      </Animated.ScrollView>

      {/* Solid bar that fades in once the photo has scrolled away. */}
      <Animated.View
        pointerEvents="none"
        style={[
          styles.headerBar,
          { height: insets.top + HEADER_BAR_HEIGHT, paddingTop: insets.top, backgroundColor: colors.surface, borderBottomColor: colors.border },
          headerBarStyle,
        ]}
      >
        <ThemedText style={styles.headerTitle} numberOfLines={1}>
          {dish.name}
        </ThemedText>
      </Animated.View>

      <View style={[styles.headerButtons, { top: insets.top + (HEADER_BAR_HEIGHT - 40) / 2 }]} pointerEvents="box-none">
        <HeaderButton icon="chevron-back" accessibilityLabel="Back" onPress={() => router.back()} />
        <HeaderButton
          icon={isFavorite ? 'heart' : 'heart-outline'}
          iconColor={isFavorite ? colors.error : undefined}
          accessibilityLabel={isFavorite ? `Remove ${dish.name} from favourites` : `Add ${dish.name} to favourites`}
          selected={isFavorite}
          onPress={() => toggleFavorite(dish.id)}
        />
      </View>

      {detail && (
        <View
          onLayout={(e) => setFooterHeight(e.nativeEvent.layout.height)}
          style={[
            styles.footer,
            { paddingBottom: insets.bottom + 12, backgroundColor: colors.surface, borderTopColor: colors.border },
          ]}
        >
          <Pressable
            accessibilityRole="button"
            onPress={openRecipe}
            style={({ pressed }) => [styles.cta, { backgroundColor: colors.primaryDark }, pressed && { opacity: 0.85 }]}
          >
            <ThemedText style={styles.ctaText} themeColor="textInverseOnPrimary">
              View recipe
            </ThemedText>
          </Pressable>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  notFound: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
  },
  hero: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
  },
  heroScrim: {
    ...StyleSheet.absoluteFill,
    // Darkens the top (status bar, buttons) and bottom (disclaimer) so both stay readable.
    backgroundImage:
      'linear-gradient(180deg, rgba(0,0,0,0.35) 0%, rgba(0,0,0,0) 30%, rgba(0,0,0,0) 65%, rgba(0,0,0,0.45) 100%)',
  },
  disclaimer: {
    position: 'absolute',
    left: 16,
    right: 16,
    fontSize: 11,
    textShadowColor: 'rgba(0, 0, 0, 0.5)',
    textShadowRadius: 4,
  },
  sheet: {
    borderTopLeftRadius: SHEET_OVERLAP,
    borderTopRightRadius: SHEET_OVERLAP,
    paddingTop: 10,
  },
  grabber: {
    alignSelf: 'center',
    width: 40,
    height: 4,
    borderRadius: 2,
    marginBottom: 16,
  },
  chip: {
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  dietChip: {
    borderWidth: 1.5,
    borderRadius: 999,
  },
  capitalize: {
    textTransform: 'capitalize',
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
    marginTop: 12,
    marginBottom: 12,
  },
  title: {
    flex: 1,
    fontSize: 26,
    lineHeight: 32,
    fontFamily: Fonts.bold,
  },
  recipeIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  description: {
    marginTop: 14,
    marginBottom: 18,
  },
  sections: {
    marginTop: 28,
    gap: 28,
  },
  headerBar: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    borderBottomWidth: StyleSheet.hairlineWidth,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 72,
  },
  headerTitle: {
    fontSize: 16,
    lineHeight: 22,
    fontFamily: Fonts.semiBold,
  },
  headerButtons: {
    position: 'absolute',
    left: 16,
    right: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  footer: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    paddingTop: 12,
    paddingHorizontal: 16,
    borderTopWidth: StyleSheet.hairlineWidth,
  },
  cta: {
    minHeight: 52,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ctaText: {
    fontSize: 16,
    lineHeight: 22,
    fontFamily: Fonts.semiBold,
  },
});
