import Ionicons from '@expo/vector-icons/Ionicons';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { NativeSheet } from '@/components/NativeSheet';
import { Fonts } from '@/constants/Fonts';
import { useThemeColors } from '@/hooks/useThemeColors';

export type AppLanguage = 'en' | 'hi' | 'mr';

/** Each language in its own script, with the English name beside non-English ones. */
export const LANGUAGES: { code: AppLanguage; native: string; english?: string }[] = [
  { code: 'en', native: 'English' },
  { code: 'hi', native: 'हिन्दी', english: 'Hindi' },
  { code: 'mr', native: 'मराठी', english: 'Marathi' },
];

export const languageName = (code: AppLanguage) => LANGUAGES.find((l) => l.code === code)?.native ?? code;

type LanguageSheetProps = {
  open: boolean;
  value: AppLanguage;
  onSave: (language: AppLanguage) => void;
  onClose: () => void;
};

/** Pick the app language in a native bottom sheet; nothing changes until "Save changes". */
export function LanguageSheet({ open, value, onSave, onClose }: LanguageSheetProps) {
  const colors = useThemeColors();
  const [draft, setDraft] = useState(value);

  // Start from the saved language each time the sheet opens, dropping an unsaved pick.
  const [wasOpen, setWasOpen] = useState(open);
  if (open !== wasOpen) {
    setWasOpen(open);
    if (open) setDraft(value);
  }

  return (
    <NativeSheet open={open} onClose={onClose}>
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={[styles.title, { color: colors.text }]} accessibilityRole="header">
            Language
          </Text>
          <Pressable
            onPress={onClose}
            hitSlop={12}
            style={({ pressed }) => pressed && styles.pressed}
            accessibilityRole="button"
            accessibilityLabel="Close"
          >
            <Ionicons name="close" size={26} color={colors.textSecondary} />
          </Pressable>
        </View>

        <View style={styles.options} accessibilityRole="radiogroup">
          {LANGUAGES.map((language) => {
            const selected = language.code === draft;
            return (
              <Pressable
                key={language.code}
                onPress={() => setDraft(language.code)}
                style={({ pressed }) => [
                  styles.option,
                  selected
                    ? { backgroundColor: colors.primaryLight, borderColor: colors.primaryDark }
                    : { backgroundColor: colors.surface, borderColor: colors.border },
                  pressed && styles.pressed,
                ]}
                accessibilityRole="radio"
                accessibilityState={{ checked: selected }}
                accessibilityLabel={language.english ? `${language.native}, ${language.english}` : language.native}
              >
                <View style={styles.optionText}>
                  <Text style={[styles.native, { color: selected ? colors.primaryDark : colors.text }]}>
                    {language.native}
                  </Text>
                  {language.english && (
                    <Text style={[styles.english, { color: colors.textMuted }]}>{language.english}</Text>
                  )}
                </View>
                <View
                  style={[
                    styles.radio,
                    selected
                      ? { backgroundColor: colors.primaryDark, borderColor: colors.primaryDark }
                      : { borderColor: colors.divider },
                  ]}
                >
                  {selected && <View style={styles.radioDot} />}
                </View>
              </Pressable>
            );
          })}
        </View>

        <Text style={[styles.note, { color: colors.textMuted }]}>The app switches language as soon as you save.</Text>

        <Pressable
          onPress={() => {
            onSave(draft);
            onClose();
          }}
          style={({ pressed }) => [styles.save, { backgroundColor: colors.primaryDark }, pressed && styles.pressed]}
          accessibilityRole="button"
        >
          <Text style={styles.saveText}>Save changes</Text>
        </Pressable>
      </View>
    </NativeSheet>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 24,
    paddingTop: 28,
    paddingBottom: 16,
    gap: 16,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  title: {
    fontFamily: Fonts.bold,
    fontSize: 26,
  },
  options: {
    gap: 12,
  },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 64,
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderRadius: 18,
    borderCurve: 'continuous',
    borderWidth: 1.5,
  },
  optionText: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 10,
  },
  native: {
    fontFamily: Fonts.bold,
    fontSize: 22,
  },
  english: {
    fontFamily: Fonts.regular,
    fontSize: 16,
  },
  radio: {
    width: 26,
    height: 26,
    borderRadius: 13,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#FFFFFF',
  },
  note: {
    fontFamily: Fonts.regular,
    fontSize: 14,
  },
  save: {
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 4,
  },
  saveText: {
    color: '#FFFFFF',
    fontFamily: Fonts.bold,
    fontSize: 18,
  },
  pressed: {
    opacity: 0.7,
  },
});
