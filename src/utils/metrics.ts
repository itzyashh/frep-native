import { useMemo } from 'react';
import { useWindowDimensions } from 'react-native';

/**
 * Width of the design frame the sizes come from.
 * The design screenshots are 1284px wide at @3x, i.e. 428pt.
 */
export const GUIDELINE_BASE_WIDTH = 428;

/** Scales `size` in full proportion to the screen width. */
export function horizontalScale(size: number, screenWidth: number): number {
  return (screenWidth / GUIDELINE_BASE_WIDTH) * size;
}

/**
 * Scales `size` only part of the way (`factor` 0–1) toward full width scaling,
 * so things don't get huge on tablets or tiny on small phones.
 */
export function moderateScale(size: number, screenWidth: number, factor = 0.5): number {
  return size + (horizontalScale(size, screenWidth) - size) * factor;
}

export type Metrics = {
  /** Full width-based scaling. */
  hs: (size: number) => number;
  /** Gentle width-based scaling; use this for most fixed sizes. */
  ms: (size: number, factor?: number) => number;
  width: number;
};

/**
 * Width-based scaling helpers that update on rotation / window resize.
 *
 * Use for fixed sizes (heights, padding, icon sizes). Don't scale font sizes:
 * text already follows the user's accessibility text-size setting.
 * There is intentionally no vertical scale: phone heights vary too much.
 */
export function useMetrics(): Metrics {
  const { width } = useWindowDimensions();

  return useMemo(
    () => ({
      width,
      hs: (size) => horizontalScale(size, width),
      ms: (size, factor) => moderateScale(size, width, factor),
    }),
    [width],
  );
}
