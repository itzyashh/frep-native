import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { NativeTabs } from 'expo-router/native-tabs';

import { Fonts } from '@/constants/Fonts';
import { useThemeColors } from '@/hooks/useThemeColors';

/**
 * Platform-native tab bar: Liquid Glass on iOS 26+, Material 3 bottom navigation on Android.
 * Icons: SF Symbols (`sf`) on iOS, Material Symbols (`md`) on Android (Meals uses a vector icon on iOS).
 */
export default function TabsLayout() {
  const colors = useThemeColors();

  return (
    <NativeTabs
      tintColor={colors.tabActive}
      iconColor={{ default: colors.tabInactive, selected: colors.tabActive }}
      labelStyle={{ fontFamily: Fonts.medium }}
      minimizeBehavior="onScrollDown"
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

      <NativeTabs.Trigger name="pantry">
        <NativeTabs.Trigger.Icon sf={{ default: 'shippingbox', selected: 'shippingbox.fill' }} md="kitchen" />
        <NativeTabs.Trigger.Label>Pantry</NativeTabs.Trigger.Label>
      </NativeTabs.Trigger>

      <NativeTabs.Trigger name="profile">
        <NativeTabs.Trigger.Icon sf={{ default: 'person', selected: 'person.fill' }} md="person" />
        <NativeTabs.Trigger.Label>Profile</NativeTabs.Trigger.Label>
      </NativeTabs.Trigger>
    </NativeTabs>
  );
}
