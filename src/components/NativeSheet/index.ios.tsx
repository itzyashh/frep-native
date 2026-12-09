import { BottomSheet, Group, Host, Rectangle, RNHostView } from '@expo/ui/swift-ui';
import { foregroundStyle, presentationDragIndicator } from '@expo/ui/swift-ui/modifiers';
import { StyleSheet } from 'react-native';

import { useThemeName } from '@/hooks/useThemeColors';

import type { NativeSheetProps } from './types';

/** A native SwiftUI bottom sheet, sized to its React Native content. */
export function NativeSheet({ open, onClose, children }: NativeSheetProps) {
  const themeName = useThemeName();

  return (
    <Host style={styles.host} colorScheme={themeName}>
      <BottomSheet
        isPresented={open}
        onIsPresentedChange={(presented) => {
          if (!presented) onClose();
        }}
        fitToContents
        // White frosting over the system glass (a dark one in dark mode), so the sheet reads as a
        // soft white panel while staying slightly translucent.
        presentationBackground={<Rectangle modifiers={[foregroundStyle(SHEET_TINT[themeName])]} />}
      >
        <Group modifiers={[presentationDragIndicator('visible')]}>
          <RNHostView matchContents={{ vertical: true }}>{children}</RNHostView>
        </Group>
      </BottomSheet>
    </Host>
  );
}

const SHEET_TINT = {
  light: 'rgba(255, 255, 255, 0.75)',
  dark: 'rgba(30, 30, 30, 0.75)',
};

const styles = StyleSheet.create({
  // The sheet presents itself; the host only needs to exist in the tree.
  host: {
    position: 'absolute',
    width: 0,
    height: 0,
  },
});
