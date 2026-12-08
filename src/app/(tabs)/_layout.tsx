import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { NativeTabs } from 'expo-router/native-tabs';
import { StyleSheet, View } from 'react-native';

import { QuickActionFab } from '@/components/meals/QuickActionFab';
import { Fonts } from '@/constants/Fonts';
import { useThemeColors } from '@/hooks/useThemeColors';
import { useTabBarStyle } from '@/state/tabBarStyle';

/**
 * Platform-native tab bar: Liquid Glass on iOS 26+, Material 3 bottom navigation on Android.
 * Icons: SF Symbols (`sf`) on iOS, Material Symbols (`md`) on Android (Meals uses a vector icon on iOS).
 *
 * The middle `quick` tab changes with the tab bar style (long-press Menu on Meals to switch):
 * hidden for `floating`, a blank disabled slot under the glass button for `centered`,
 * an icon-only fork & knife tab for `tabs`.
 */
export default function TabsLayout() {
  const colors = useThemeColors();
  const style = useTabBarStyle();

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
      >
        <NativeTabs.Trigger name="index">
          {/* No chef hat in SF Symbols, so iOS uses the icon-font glyph; Android has `chef_hat` natively. */}
          <NativeTabs.Trigger.Icon
            src={<NativeTabs.Trigger.VectorIcon family={MaterialCommunityIcons} name="chef-hat" />}
            md="chef_hat"
          />
          <NativeTabs.Trigger.Label>Meals</NativeTabs.Trigger.Label>
        </NativeTabs.Trigger>

        <NativeTabs.Trigger name="recipes">
          <NativeTabs.Trigger.Icon sf={{ default: 'book', selected: 'book.fill' }} md="menu_book" />
          <NativeTabs.Trigger.Label>Recipes</NativeTabs.Trigger.Label>
        </NativeTabs.Trigger>

        <NativeTabs.Trigger
          name="quick"
          hidden={style === 'floating'}
          disabled={style === 'centered'}
          accessibilityLabel={style === 'tabs' ? 'Quick actions' : ''}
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

        <NativeTabs.Trigger name="pantry">
          <NativeTabs.Trigger.Icon sf={{ default: 'shippingbox', selected: 'shippingbox.fill' }} md="kitchen" />
          <NativeTabs.Trigger.Label>Pantry</NativeTabs.Trigger.Label>
        </NativeTabs.Trigger>

        <NativeTabs.Trigger name="profile">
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
