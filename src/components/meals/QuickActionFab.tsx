import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { GlassView, isLiquidGlassAvailable } from 'expo-glass-effect';
import { Pressable, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useThemeColors } from '@/hooks/useThemeColors';

const SIZE = 56;

/** iOS 26+ only; Android and older iOS fall back to the solid button. */
const HAS_GLASS = isLiquidGlassAvailable();

/** Extra scroll padding screens should add so content can scroll clear of the button. */
export const QUICK_ACTION_FAB_CLEARANCE = SIZE + 24;

/**
 * Floating action button pinned bottom-right of a tab screen, above the native tab bar.
 * `SafeAreaView` reads this screen's own bottom safe area, which on iOS includes the tab bar.
 */
export function QuickActionFab({ onPress }: { onPress?: () => void }) {
  const colors = useThemeColors();

  return (
    <SafeAreaView edges={['bottom']} pointerEvents="box-none" style={styles.container}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Quick actions"
        onPress={onPress}
        hitSlop={4}
        style={({ pressed }) => [pressed && { transform: [{ scale: 0.94 }] }]}
      >
        {HAS_GLASS ? (
          // Same material as the native tab bar; `isInteractive` adds the system press shimmer.
          <GlassView glassEffectStyle="regular" isInteractive style={styles.fab}>
            <MaterialCommunityIcons name="silverware-fork-knife" size={24} color={colors.text} />
          </GlassView>
        ) : (
          <View style={[styles.fab, styles.solid, { backgroundColor: colors.fab }]}>
            <MaterialCommunityIcons name="silverware-fork-knife" size={24} color={colors.fabIcon} />
          </View>
        )}
      </Pressable>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    alignItems: 'flex-end',
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  fab: {
    width: SIZE,
    height: SIZE,
    borderRadius: SIZE / 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  solid: {
    boxShadow: '0 6px 16px rgba(0, 0, 0, 0.25)',
  },
});
