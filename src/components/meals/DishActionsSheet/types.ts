import type { Dish } from '@/types/meals';

export type DishActionsSheetProps = {
  /** The dish whose ⋯ was tapped; `null` closes the sheet. */
  dish: Dish | null;
  /** Second line under the dish name, e.g. "Thursday breakfast". */
  subtitle: string;
  isFavorite: boolean;
  onToggleFavorite: () => void;
  onSwap: () => void;
  onNotForUs: () => void;
  /** Called once the sheet should close (action picked, Cancel, swipe down or tap outside). */
  onClose: () => void;
};
