import Ionicons from '@expo/vector-icons/Ionicons';
import { ScrollView, StyleSheet, View } from 'react-native';

import { GradientBackground } from '@/components/GradientBackground';
import { PantryEmoji, PantryLinkCard } from '@/components/pantry/PantryLinkCard';
import { TabScreenHeader } from '@/components/TabScreenHeader';
import { ThemedView } from '@/components/ThemedView';
import { useTabBarClearance } from '@/hooks/useTabBarClearance';
import { useThemeColors } from '@/hooks/useThemeColors';

// TODO: real count from the grocery list built from this week's plan.
const GROCERY_ITEMS_TO_BUY = 28;

export default function PantryScreen() {
  const colors = useThemeColors();
  const bottomClearance = useTabBarClearance();

  return (
    <ThemedView style={styles.container}>
      <GradientBackground />
      <ScrollView
        contentContainerStyle={{ paddingTop: 8, paddingBottom: 24 + bottomClearance }}
        contentInsetAdjustmentBehavior="automatic"
        showsVerticalScrollIndicator={false}
      >
        <TabScreenHeader title="Pantry" subtitle="Your kitchen at a glance" />

        {/* TODO: open the ingredients, equipment and grocery list screens. */}
        <View style={styles.cards}>
          <PantryLinkCard title="Ingredients" icon={<PantryEmoji>📦</PantryEmoji>} />
          <PantryLinkCard title="Equipment" icon={<PantryEmoji>🍳</PantryEmoji>} />
          <PantryLinkCard
            title="Grocery list"
            subtitle={`${GROCERY_ITEMS_TO_BUY} items to buy`}
            iconBackground={colors.fab}
            icon={<Ionicons name="cart-outline" size={28} color={colors.primary} />}
          />
        </View>
      </ScrollView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  cards: { paddingHorizontal: 16, paddingTop: 16, gap: 14 },
});
