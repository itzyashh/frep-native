import { Link } from 'expo-router';
import { Platform, StyleSheet, View, type ViewStyle } from 'react-native';

import { DishImage } from './DishImage';

type ZoomSourceImageProps = {
  source?: number | string;
  /** Size, radius, etc. of the photo slot. */
  style: ViewStyle;
  iconSize?: number;
};

/**
 * Dish photo that zooms into the dish detail (must be inside `<Link asChild>`).
 *
 * iOS hides the zoom source while the transition runs, including the whole interactive
 * swipe-back, which left an empty hole in the card. A copy of the photo sits behind the
 * source so the slot stays filled and the zoomed photo lands back on an identical image.
 */
export function ZoomSourceImage({ source, style, iconSize }: ZoomSourceImageProps) {
  // Link.AppleZoom's child goes through a Slot, which rejects array styles: flatten.
  const fill = StyleSheet.flatten([StyleSheet.absoluteFill, { borderRadius: style.borderRadius }]);

  return (
    <View style={[style, styles.slot]}>
      {Platform.OS === 'ios' && <DishImage source={source} style={fill} iconSize={iconSize} />}
      <Link.AppleZoom>
        <DishImage source={source} style={fill} iconSize={iconSize} />
      </Link.AppleZoom>
    </View>
  );
}

const styles = StyleSheet.create({
  slot: {
    overflow: 'hidden',
  },
});
