import Ionicons from '@expo/vector-icons/Ionicons';
import { Image } from 'expo-image';
import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

import { useThemeColors } from '@/hooks/useThemeColors';

type DishImageProps = {
  /** Bundled image (`require(...)`) or remote URL. */
  source?: number | string;
  style?: StyleProp<ViewStyle>;
  /** Placeholder icon size. */
  iconSize?: number;
};

/** Dish photo, or a themed placeholder when there is no image yet. */
export function DishImage({ source, style, iconSize = 32 }: DishImageProps) {
  const colors = useThemeColors();

  return (
    <View style={[styles.container, { backgroundColor: colors.primaryLight }, style]}>
      {source != null ? (
        <Image source={typeof source === 'string' ? { uri: source } : source} style={StyleSheet.absoluteFill} contentFit="cover" transition={200} />
      ) : (
        <Ionicons name="restaurant-outline" size={iconSize} color={colors.primaryBorder} accessibilityElementsHidden importantForAccessibility="no" />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
