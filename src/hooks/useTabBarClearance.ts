import { QUICK_ACTION_FAB_CLEARANCE } from '@/components/meals/QuickActionFab';
import { useTabBarStyle } from '@/state/tabBarStyle';

/** Extra bottom scroll padding so a tab screen's content clears the quick-action button. */
export function useTabBarClearance(): number {
  const style = useTabBarStyle();
  if (style === 'floating') return QUICK_ACTION_FAB_CLEARANCE.corner;
  if (style === 'centered') return QUICK_ACTION_FAB_CLEARANCE.center;
  return 0;
}
