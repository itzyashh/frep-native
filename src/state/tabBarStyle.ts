import { useSyncExternalStore } from 'react';
import { LogBox } from 'react-native';

// Switching to or from `floating` hides/shows the middle tab, which makes NativeTabs remount
// (tab state resets). Expected while comparing styles, so don't toast it every time.
LogBox.ignoreLogs(['NativeTabs remounted and reset all tab state']);

/**
 * The three quick-action layouts we're comparing, in long-press order (first is the default):
 * - `tabs`: 5 ordinary tabs, the middle one an icon-only fork & knife tab.
 * - `floating`: 4 tabs, glass button bottom-right on the Meals screen.
 * - `centered`: 5 slots, glass button over the blank middle slot, on every tab.
 */
export const TAB_BAR_STYLES = ['tabs', 'floating', 'centered'] as const;
export type TabBarStyle = (typeof TAB_BAR_STYLES)[number];

// In-memory only: resets to the default on reload. Fine while we're comparing.
let current: TabBarStyle = TAB_BAR_STYLES[0];
const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

/** Switches to the next style in `TAB_BAR_STYLES` and returns it. */
export function cycleTabBarStyle(): TabBarStyle {
  current = TAB_BAR_STYLES[(TAB_BAR_STYLES.indexOf(current) + 1) % TAB_BAR_STYLES.length];
  listeners.forEach((listener) => listener());
  return current;
}

export function useTabBarStyle(): TabBarStyle {
  return useSyncExternalStore(subscribe, () => current);
}
