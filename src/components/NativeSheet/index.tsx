import { Host, ModalBottomSheet, type ModalBottomSheetRef, RNHostView } from '@expo/ui/jetpack-compose';
import { useEffect, useRef, useState } from 'react';
import { StyleSheet } from 'react-native';

import { useThemeColors } from '@/hooks/useThemeColors';

import type { NativeSheetProps } from './types';

/** A native Material 3 modal bottom sheet (Android), sized to its React Native content. */
export function NativeSheet({ open, onClose, children }: NativeSheetProps) {
  const colors = useThemeColors();
  const sheetRef = useRef<ModalBottomSheetRef>(null);

  // The Compose sheet shows while mounted, so stay mounted until it has slid away.
  const [mounted, setMounted] = useState(open);
  if (open && !mounted) setMounted(true);

  useEffect(() => {
    if (open || !mounted) return;
    let cancelled = false;
    (sheetRef.current?.hide() ?? Promise.resolve()).then(() => {
      if (!cancelled) setMounted(false);
    });
    return () => {
      cancelled = true;
    };
  }, [open, mounted]);

  if (!mounted) return null;

  return (
    <Host style={styles.host}>
      <ModalBottomSheet
        ref={sheetRef}
        onDismissRequest={onClose}
        skipPartiallyExpanded
        containerColor={colors.surface}
        contentColor={colors.text}
      >
        <RNHostView matchContents={{ vertical: true }}>{children}</RNHostView>
      </ModalBottomSheet>
    </Host>
  );
}

const styles = StyleSheet.create({
  // The sheet opens in its own window; the host only needs to exist in the tree.
  host: {
    position: 'absolute',
    width: 0,
    height: 0,
  },
});
