import { router } from 'expo-router';

import { BitesFeed } from '@/components/bites/BitesFeed';

/**
 * Full-screen Bites, opened by the glass button in the floating and centered tab bar styles.
 * Those styles hide or disable the Bites tab, and the native tabs won't switch to it.
 */
export default function BitesPlayerScreen() {
  return <BitesFeed onClose={() => router.back()} />;
}
