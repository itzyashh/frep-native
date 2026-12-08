import { isLiquidGlassAvailable } from 'expo-glass-effect';

/**
 * iOS 26+ only. Elsewhere (Android, older iOS) components fall back to their solid styles.
 * Checked once at load; it can't change while the app runs.
 */
export const HAS_LIQUID_GLASS = isLiquidGlassAvailable();
