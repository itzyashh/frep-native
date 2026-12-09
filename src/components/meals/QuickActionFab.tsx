import { GlassView } from 'expo-glass-effect';
import { router } from 'expo-router';
import { Image, Platform, Pressable, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useThemeColors } from '@/hooks/useThemeColors';
import { HAS_LIQUID_GLASS } from '@/utils/glass';

const SIZE = 56;
const ICON_SIZE = 40;

/** Same artwork as the middle tab icon in the `tabs` style; tinted per theme below. */
const ICON = require('@/assets/images/tabs/quick-action.png');

/** Native bar height above the home indicator: iOS 26 floating bar, Android Material 3 nav bar. */
const NATIVE_TAB_BAR_HEIGHT = Platform.select({ ios: 49, default: 80 });

/** How far the centred button rises above the bar's top edge. */
const RISE = SIZE / 2 - 4;

/**
 * - `corner`: bottom-right of a screen, above the tab bar. Render it inside the screen; the
 *   screen's bottom safe area already includes the native tab bar.
 * - `center`: over the tab bar's blank middle slot. Render it after `NativeTabs` in the tabs
 *   layout so it draws on top of the bar.
 */
export type QuickActionFabPlacement = 'corner' | 'center';

/** Extra scroll padding a screen should add so its content can scroll clear of the button. */
export const QUICK_ACTION_FAB_CLEARANCE: Record<QuickActionFabPlacement, number> = {
  corner: SIZE + 24,
  center: RISE + 16,
};

type QuickActionFabProps = {
  placement: QuickActionFabPlacement;
  /** Defaults to opening Bites full screen (the Bites tab is hidden or disabled in these styles). */
  onPress?: () => void;
};

export function QuickActionFab({ placement, onPress }: QuickActionFabProps) {
  const colors = useThemeColors();
  const insets = useSafeAreaInsets();

  const position =
    placement === 'corner'
      ? { bottom: insets.bottom + 16, right: 16 }
      : { bottom: insets.bottom + NATIVE_TAB_BAR_HEIGHT - SIZE + RISE, left: 0, right: 0 };

  return (
    <View pointerEvents="box-none" style={[styles.container, position]}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Open Bites"
        onPress={onPress ?? (() => router.push('/bites-player'))}
        hitSlop={4}
        style={({ pressed }) => [pressed && { transform: [{ scale: 0.94 }] }]}
      >
        {HAS_LIQUID_GLASS ? (
          // Same material as the native tab bar; `isInteractive` adds the system press shimmer.
          <GlassView glassEffectStyle="regular" isInteractive style={styles.fab}>
            <Image source={ICON} style={[styles.icon, { tintColor: colors.text }]} />
          </GlassView>
        ) : (
          <View
            style={[
              styles.fab,
              styles.solid,
              { backgroundColor: colors.fab, borderColor: colors.background },
            ]}
          >
            <Image source={ICON} style={[styles.icon, { tintColor: colors.fabIcon }]} />
          </View>
        )}
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    alignItems: 'center',
    zIndex: 10,
    elevation: 10,
  },
  fab: {
    width: SIZE,
    height: SIZE,
    borderRadius: SIZE / 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: {
    width: ICON_SIZE,
    height: ICON_SIZE,
  },
  solid: {
    borderWidth: 3,
    boxShadow: '0 6px 16px rgba(0, 0, 0, 0.25)',
  },
});
