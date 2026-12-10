import { LogBox } from 'react-native';
import { create } from 'zustand';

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

type TabBarStyleState = {
  style: TabBarStyle;
  /** Switches to the next style in `TAB_BAR_STYLES`. */
  cycle: () => void;
};

// In-memory only: resets to the default on reload. Fine while we're comparing.
export const useTabBarStyleStore = create<TabBarStyleState>()((set) => ({
  style: TAB_BAR_STYLES[0],
  cycle: () =>
    set((state) => ({
      style: TAB_BAR_STYLES[(TAB_BAR_STYLES.indexOf(state.style) + 1) % TAB_BAR_STYLES.length],
    })),
}));

/** The current tab bar style; re-renders only when it changes. */
export const useTabBarStyle = () => useTabBarStyleStore((state) => state.style);
