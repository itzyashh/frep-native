import Ionicons from '@expo/vector-icons/Ionicons';
import { useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';

import { GradientBackground } from '@/components/GradientBackground';
import { QUICK_ACTION_FAB_CLEARANCE } from '@/components/meals/QuickActionFab';
import { type AppLanguage, LanguageSheet, languageName } from '@/components/profile/LanguageSheet';
import { SettingsGroup, type SettingsRow } from '@/components/profile/SettingsGroup';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { useThemeColors } from '@/hooks/useThemeColors';
import { useTabBarStyle } from '@/state/tabBarStyle';

// Demo data — no backend yet.
const USER = { name: 'Yash', phone: '+917719810905' };

const initials = (name: string) => name.slice(0, 2).toUpperCase();

// The "App language" group is built in the screen, since its row opens the language sheet.
const GROUPS: { label: string; rows: SettingsRow[] }[] = [
  {
    label: 'Your cook',
    rows: [
      { icon: 'person-add-outline', title: 'Add your cook', subtitle: 'Sees your meals · manages pantry/equipment' },
      { icon: 'people-outline', title: 'My cooks', subtitle: 'Invites, access and removal' },
    ],
  },
  {
    label: 'Meal preferences',
    rows: [
      { icon: 'restaurant-outline', title: 'Cooking level', value: 'Home Cook' },
      { icon: 'leaf-outline', title: 'Dietary preference', value: 'Eggitarian' },
      { icon: 'egg-outline', title: 'Egg preferences', value: '5 egg meals / week' },
      { icon: 'warning-outline', title: 'Allergens & dislikes', value: 'None' },
      { icon: 'options-outline', title: 'Meal style', value: 'Desi + global' },
      { icon: 'eye-off-outline', title: 'Hidden dishes', value: 'None' },
    ],
  },
];

export default function ProfileScreen() {
  const colors = useThemeColors();
  const tabBarStyle = useTabBarStyle();
  const bottomClearance =
    tabBarStyle === 'floating'
      ? QUICK_ACTION_FAB_CLEARANCE.corner
      : tabBarStyle === 'centered'
        ? QUICK_ACTION_FAB_CLEARANCE.center
        : 0;
  // TODO: persist, and translate the app with it (only the label changes for now).
  const [language, setLanguage] = useState<AppLanguage>('en');
  const [languageSheetOpen, setLanguageSheetOpen] = useState(false);

  return (
    <ThemedView style={styles.container}>
      <GradientBackground />
      <ScrollView
        contentContainerStyle={{ paddingTop: 8, paddingBottom: 24 + bottomClearance }}
        contentInsetAdjustmentBehavior="automatic"
        showsVerticalScrollIndicator={false}
      >
        <ThemedText type="title" style={styles.title}>
          Profile
        </ThemedText>

        <View style={styles.content}>
          <View style={[styles.userCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
            <View
              style={[
                styles.avatar,
                { backgroundImage: `linear-gradient(135deg, ${colors.primary} 0%, ${colors.primaryDark} 100%)` },
              ]}
            >
              <ThemedText style={styles.avatarText} lightColor="#FFFFFF" darkColor="#FFFFFF">
                {initials(USER.name)}
              </ThemedText>
            </View>
            <View style={styles.userText}>
              <ThemedText type="title">{USER.name}</ThemedText>
              <ThemedText themeColor="textSecondary">{USER.phone}</ThemedText>
            </View>
            <View style={[styles.editButton, { backgroundColor: colors.surfaceMuted }]}>
              <Ionicons name="pencil-outline" size={18} color={colors.text} />
            </View>
          </View>

          <SettingsGroup
            label="App language"
            rows={[
              {
                icon: 'language-outline',
                title: 'Language',
                subtitle: 'App text and recipe steps',
                value: languageName(language),
                onPress: () => setLanguageSheetOpen(true),
              },
            ]}
          />

          {GROUPS.map((group) => (
            <SettingsGroup key={group.label} label={group.label} rows={group.rows} />
          ))}
        </View>
      </ScrollView>

      <LanguageSheet
        open={languageSheetOpen}
        value={language}
        onSave={setLanguage}
        onClose={() => setLanguageSheetOpen(false)}
      />
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  title: { paddingHorizontal: 16, paddingVertical: 8 },
  content: { paddingHorizontal: 16, paddingTop: 8, gap: 24 },
  userCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    padding: 16,
    borderRadius: 24,
    borderWidth: StyleSheet.hairlineWidth,
  },
  avatar: { width: 64, height: 64, borderRadius: 32, alignItems: 'center', justifyContent: 'center' },
  avatarText: { fontSize: 24, lineHeight: 30, fontWeight: '600' },
  userText: { flex: 1 },
  editButton: { width: 40, height: 40, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
});
