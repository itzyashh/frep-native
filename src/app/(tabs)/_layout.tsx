import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { NativeTabs } from 'expo-router/native-tabs';
import { Platform, StyleSheet, View } from 'react-native';

import { QuickActionFab } from '@/components/meals/QuickActionFab';
import { Fonts } from '@/constants/Fonts';
import { useThemeColors } from '@/hooks/useThemeColors';
import { useTabBarStyle } from '@/state/tabBarStyle';

/** Android draws every tab icon at 24dp by default; the plate icon gets much more room. */
const BITES_ICON_SIZE_ANDROID = 36;
/** The other tab icons, slightly up from the 24dp default. */
const TAB_ICON_SIZE_ANDROID = 27;

/**
 * Platform-native tab bar: Liquid Glass on iOS 26+, Material 3 bottom navigation on Android.
 * Icons: SF Symbols (`sf`) on iOS, Material Symbols (`md`) on Android (Meals uses a vector icon on iOS).
 *
 * The middle `bites` tab (short cooking videos) changes with the tab bar style (long-press Menu on Meals to switch):
 * hidden for `floating`, a blank disabled slot under the glass button for `centered`,
 * an icon-only fork & knife tab for `tabs`.
 */
export default function TabsLayout() {
  const colors = useThemeColors();
  const style = useTabBarStyle();

  // A per-tab `standardAppearance` replaces the one Expo Router builds from the props below,
  // so it repeats those props and only adds the icon size. Android only; iOS ignores it.
  const androidIconSize = (size: number) =>
    Platform.OS === 'android'
      ? {
          android: {
            standardAppearance: {
              tabBarBackgroundColor: colors.tabBarBackground,
              tabBarItemRippleColor: colors.primarySoft,
              tabBarItemLabelVisibilityMode: 'labeled' as const,
              tabBarItemActiveIndicatorColor: colors.primaryLight,
              tabBarItemActiveIndicatorEnabled: true,
              tabBarItemTitleFontFamily: Fonts.medium,
              tabBarItemIconSize: size,
              normal: { tabBarItemTitleFontColor: colors.tabInactive, tabBarItemIconColor: colors.tabInactive },
              selected: { tabBarItemTitleFontColor: colors.tabActive, tabBarItemIconColor: colors.tabActive },
            },
          },
        }
      : undefined;
  const tabIconProps = androidIconSize(TAB_ICON_SIZE_ANDROID);

  return (
    // The wrapper is always rendered so switching styles doesn't remount the tabs.
    <View style={styles.container}>
      <NativeTabs
        tintColor={colors.tabActive}
        iconColor={{ default: colors.tabInactive, selected: colors.tabActive }}
        labelStyle={{ fontFamily: Fonts.medium }}
        // A minimized bar would leave the centred button floating over nothing.
        minimizeBehavior={style === 'centered' ? 'never' : 'onScrollDown'}
        // Android-only below; iOS 26 draws its own glass background.
        backgroundColor={colors.tabBarBackground}
        indicatorColor={colors.primaryLight}
        rippleColor={colors.primarySoft}
        labelVisibilityMode="labeled"
      >
        <NativeTabs.Trigger name="index" unstable_nativeProps={tabIconProps}>
          {/* No chef hat in SF Symbols, so iOS uses the icon-font glyph; Android has `chef_hat` natively. */}
          <NativeTabs.Trigger.Icon
            src={<NativeTabs.Trigger.VectorIcon family={MaterialCommunityIcons} name="chef-hat" />}
            md="chef_hat"
          />
          <NativeTabs.Trigger.Label>Meals</NativeTabs.Trigger.Label>
        </NativeTabs.Trigger>

        <NativeTabs.Trigger name="recipes" unstable_nativeProps={tabIconProps}>
          <NativeTabs.Trigger.Icon sf={{ default: 'book', selected: 'book.fill' }} md="menu_book" />
          <NativeTabs.Trigger.Label>Recipes</NativeTabs.Trigger.Label>
        </NativeTabs.Trigger>

        <NativeTabs.Trigger
          name="bites"
          hidden={style === 'floating'}
          disabled={style === 'centered'}
          accessibilityLabel={style === 'tabs' ? 'Bites' : ''}
          unstable_nativeProps={style === 'tabs' ? androidIconSize(BITES_ICON_SIZE_ANDROID) : tabIconProps}
        >
          {style === 'tabs' && (
            // Custom crossed fork & knife in a plate; `template` tints it like the other tab icons.
            <NativeTabs.Trigger.Icon
              src={require('@/assets/images/tabs/quick-action.png')}
              renderingMode="template"
            />
          )}
          <NativeTabs.Trigger.Label hidden />
        </NativeTabs.Trigger>

        <NativeTabs.Trigger name="pantry" unstable_nativeProps={tabIconProps}>
          <NativeTabs.Trigger.Icon sf={{ default: 'shippingbox', selected: 'shippingbox.fill' }} md="kitchen" />
          <NativeTabs.Trigger.Label>Pantry</NativeTabs.Trigger.Label>
        </NativeTabs.Trigger>

        <NativeTabs.Trigger name="profile" unstable_nativeProps={tabIconProps}>
          <NativeTabs.Trigger.Icon sf={{ default: 'person', selected: 'person.fill' }} md="person" />
          <NativeTabs.Trigger.Label>Profile</NativeTabs.Trigger.Label>
        </NativeTabs.Trigger>
      </NativeTabs>

      {/* After NativeTabs so it draws over the bar. TODO: wire to the real quick action. */}
      {style === 'centered' && <QuickActionFab placement="center" />}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
});
