import type { ComponentProps } from 'react';
import { Pressable, type StyleProp, type ViewStyle } from 'react-native';

type PressableCardProps = Omit<ComponentProps<typeof Pressable>, 'style'> & {
  style?: StyleProp<ViewStyle>;
  /** Opacity while pressed. */
  pressedOpacity?: number;
};

/**
 * Pressable with a plain `style` plus built-in press feedback, for use as a `<Link asChild>` child.
 * Link merges its props into the child as objects, which drops a Pressable's `({ pressed }) => ...`
 * style function, and an array `style` makes it throw. Pass a flattened style here instead.
 */
export function PressableCard({ style, pressedOpacity = 0.85, ...rest }: PressableCardProps) {
  return <Pressable {...rest} style={({ pressed }) => [style, pressed && { opacity: pressedOpacity }]} />;
}
