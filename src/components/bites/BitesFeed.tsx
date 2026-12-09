import Ionicons from '@expo/vector-icons/Ionicons';
import { useIsFocused } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useCallback, useState } from 'react';
import {
  FlatList,
  type LayoutChangeEvent,
  type NativeScrollEvent,
  type NativeSyntheticEvent,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { BiteItem } from '@/components/bites/BiteItem';
import { Fonts } from '@/constants/Fonts';
import { mockBites } from '@/data/mockBites';
import type { Bite } from '@/types/bites';

type BitesFeedProps = {
  /** Shows a close button in the header, for the full-screen player opened from the glass button. */
  onClose?: () => void;
};

/** Short-video feed: one full-height bite per page, swipe up for the next. */
export function BitesFeed({ onClose }: BitesFeedProps) {
  const insets = useSafeAreaInsets();
  const focused = useIsFocused();
  const [height, setHeight] = useState(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const [muted, setMuted] = useState(false);

  const onLayout = (e: LayoutChangeEvent) => setHeight(e.nativeEvent.layout.height);

  const onScrollEnd = useCallback(
    (e: NativeSyntheticEvent<NativeScrollEvent>) => {
      if (height > 0) setActiveIndex(Math.round(e.nativeEvent.contentOffset.y / height));
    },
    [height],
  );

  const renderItem = useCallback(
    ({ item, index }: { item: Bite; index: number }) => (
      <BiteItem
        bite={item}
        height={height}
        active={focused && index === activeIndex}
        shouldLoad={Math.abs(index - activeIndex) <= 1}
        muted={muted}
        bottomInset={insets.bottom}
      />
    ),
    [height, focused, activeIndex, muted, insets.bottom],
  );

  return (
    <View style={styles.container} onLayout={onLayout}>
      {focused && <StatusBar style="light" />}

      {height > 0 && (
        <FlatList
          data={mockBites}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          extraData={renderItem}
          getItemLayout={(_, index) => ({ length: height, offset: height * index, index })}
          pagingEnabled
          decelerationRate="fast"
          showsVerticalScrollIndicator={false}
          // Pages must line up with the screen; automatic insets would offset every snap point.
          contentInsetAdjustmentBehavior="never"
          onMomentumScrollEnd={onScrollEnd}
          windowSize={3}
          initialNumToRender={1}
          maxToRenderPerBatch={2}
        />
      )}

      <View style={[styles.header, { paddingTop: insets.top + 8 }]} pointerEvents="box-none">
        <View style={styles.headerLeft}>
          {onClose && (
            <Pressable
              onPress={onClose}
              hitSlop={10}
              style={({ pressed }) => [styles.iconButton, pressed && styles.pressed]}
              accessibilityRole="button"
              accessibilityLabel="Close Bites"
            >
              <Ionicons name="close" size={22} color="#FFFFFF" />
            </Pressable>
          )}
          <Text style={styles.headerTitle}>Bites</Text>
        </View>
        <Pressable
          onPress={() => setMuted((m) => !m)}
          hitSlop={10}
          style={({ pressed }) => [styles.iconButton, pressed && styles.pressed]}
          accessibilityRole="button"
          accessibilityLabel={muted ? 'Unmute' : 'Mute'}
        >
          <Ionicons name={muted ? 'volume-mute' : 'volume-high'} size={20} color="#FFFFFF" />
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
  },
  header: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  headerTitle: {
    color: '#FFFFFF',
    fontFamily: Fonts.bold,
    fontSize: 22,
    textShadowColor: 'rgba(0, 0, 0, 0.6)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 4,
  },
  iconButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(0, 0, 0, 0.35)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  pressed: {
    opacity: 0.6,
  },
});
