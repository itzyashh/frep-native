import type { ReactElement } from 'react';

export type NativeSheetProps = {
  /** Whether the sheet is presented. Set it to `false` to animate the sheet away. */
  open: boolean;
  /** The user dismissed the sheet (swipe down, tap outside, back button): set `open` to `false`. */
  onClose: () => void;
  /** React Native content, sized to fit. Keep it rendered while `open` turns false so it doesn't blank mid-animation. */
  children: ReactElement;
};
