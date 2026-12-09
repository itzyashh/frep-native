import { useState } from 'react';

import { NativeSheet } from '@/components/NativeSheet';

import { DishActionsContent } from './DishActionsContent';
import type { DishActionsSheetProps } from './types';

/** Dish ⋯ actions in a native bottom sheet (SwiftUI on iOS, Material 3 on Android). */
export function DishActionsSheet({
  dish,
  subtitle,
  isFavorite,
  onToggleFavorite,
  onSwap,
  onNotForUs,
  onClose,
}: DishActionsSheetProps) {
  // Freeze what the sheet shows while it animates away: `dish` turns null and the
  // favourite may have just flipped, neither of which should show on the way out.
  const [shown, setShown] = useState(dish ? { dish, subtitle, isFavorite } : null);
  if (dish && (dish !== shown?.dish || subtitle !== shown.subtitle || isFavorite !== shown.isFavorite)) {
    setShown({ dish, subtitle, isFavorite });
  }

  const onAction = (action: 'swap' | 'favorite' | 'notForUs' | 'cancel') => {
    onClose();
    if (action === 'swap') onSwap();
    else if (action === 'favorite') onToggleFavorite();
    else if (action === 'notForUs') onNotForUs();
  };

  if (!shown) return null;

  return (
    <NativeSheet open={dish !== null} onClose={onClose}>
      <DishActionsContent
        dish={shown.dish}
        subtitle={shown.subtitle}
        isFavorite={shown.isFavorite}
        onAction={onAction}
      />
    </NativeSheet>
  );
}
