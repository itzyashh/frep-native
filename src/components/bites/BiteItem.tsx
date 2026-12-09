import Ionicons from '@expo/vector-icons/Ionicons';
import { useEvent } from 'expo';
import { useVideoPlayer, type VideoPlayer, VideoView } from 'expo-video';
import { memo, useEffect, useState } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';

import { Fonts } from '@/constants/Fonts';
import type { Bite } from '@/types/bites';

type BiteItemProps = {
  bite: Bite;
  height: number;
  /** The bite on screen while the tab is focused: plays; every other bite pauses and rewinds. */
  active: boolean;
  /** Load the video only near the visible bite, so a long feed doesn't hold every clip in memory. */
  shouldLoad: boolean;
  muted: boolean;
  /** Space to keep clear at the bottom (tab bar + home indicator). */
  bottomInset: number;
};

/** One full-height bite: looping video, tap to pause, actions on the right, details at the bottom. */
export const BiteItem = memo(function BiteItem({
  bite,
  height,
  active,
  shouldLoad,
  muted,
  bottomInset,
}: BiteItemProps) {
  const player = useVideoPlayer(shouldLoad ? bite.video : null, (p) => {
    p.loop = true;
    p.timeUpdateEventInterval = 0.25;
  });
  const { status } = useEvent(player, 'statusChange', { status: player.status });
  const { currentTime } = useEvent(player, 'timeUpdate', {
    currentTime: 0,
    currentLiveTimestamp: null,
    currentOffsetFromLive: null,
    bufferedPosition: 0,
  });

  const [paused, setPaused] = useState(false);
  const [liked, setLiked] = useState(false);
  const [saved, setSaved] = useState(false);

  // Leaving a bite clears a manual pause (adjusting state during render, not in an effect).
  const [wasActive, setWasActive] = useState(active);
  if (wasActive !== active) {
    setWasActive(active);
    if (!active) setPaused(false);
  }

  useEffect(() => {
    setPlayerMuted(player, muted);
  }, [player, muted]);

  useEffect(() => {
    if (active && !paused) {
      player.play();
    } else {
      player.pause();
    }
  }, [player, active, paused]);

  // Leaving a bite rewinds it, like other short-video feeds.
  useEffect(() => {
    if (!active) rewind(player);
  }, [player, active]);

  const progress = player.duration > 0 ? Math.min(currentTime / player.duration, 1) : 0;

  return (
    <View style={[styles.container, { height }]}>
      <VideoView
        player={player}
        style={StyleSheet.absoluteFill}
        contentFit="cover"
        nativeControls={false}
        allowsPictureInPicture={false}
      />

      <Pressable
        style={styles.tapArea}
        onPress={() => setPaused((p) => !p)}
        accessibilityRole="button"
        accessibilityLabel={paused ? 'Play video' : 'Pause video'}
      >
        {status === 'loading' && active && <ActivityIndicator color="#FFFFFF" size="large" />}
        {paused && (
          <View style={styles.playBadge}>
            <Ionicons name="play" size={40} color="#FFFFFF" />
          </View>
        )}
      </Pressable>

      <View style={[styles.bottom, { paddingBottom: bottomInset + 12 }]} pointerEvents="box-none">
        <View style={styles.details} pointerEvents="none">
          <Text style={styles.title}>{bite.title}</Text>
          <Text style={styles.source}>{bite.source}</Text>
          <Text style={styles.caption} numberOfLines={2}>
            {bite.caption}
          </Text>
          <View style={styles.tags}>
            {bite.tags.map((tag) => (
              <View key={tag} style={styles.tag}>
                <Text style={styles.tagText}>{tag}</Text>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.actions}>
          <BiteAction
            icon={liked ? 'heart' : 'heart-outline'}
            color={liked ? '#FF4D67' : '#FFFFFF'}
            label="Like"
            selected={liked}
            onPress={() => setLiked((v) => !v)}
          />
          <BiteAction
            icon={saved ? 'bookmark' : 'bookmark-outline'}
            label="Save"
            selected={saved}
            onPress={() => setSaved((v) => !v)}
          />
          {/* TODO: open the recipe and the share sheet. */}
          <BiteAction icon="restaurant-outline" label="Recipe" />
          <BiteAction icon="paper-plane-outline" label="Share" />
        </View>
      </View>

      <View style={[styles.progressTrack, { bottom: bottomInset }]} pointerEvents="none">
        <View style={[styles.progressFill, { width: `${progress * 100}%` }]} />
      </View>
    </View>
  );
});

// The player is a native object, so it's written through helpers rather than mutated inline.
function setPlayerMuted(player: VideoPlayer, muted: boolean) {
  player.muted = muted;
}

function rewind(player: VideoPlayer) {
  player.currentTime = 0;
}

type BiteActionProps = {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  color?: string;
  selected?: boolean;
  onPress?: () => void;
};

function BiteAction({ icon, label, color = '#FFFFFF', selected, onPress }: BiteActionProps) {
  return (
    <Pressable
      onPress={onPress}
      hitSlop={8}
      style={({ pressed }) => [styles.action, pressed && styles.pressed]}
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={selected === undefined ? undefined : { selected }}
    >
      <Ionicons name={icon} size={30} color={color} style={styles.shadow} />
      <Text style={styles.actionLabel}>{label}</Text>
    </Pressable>
  );
}

const textShadow = {
  textShadowColor: 'rgba(0, 0, 0, 0.6)',
  textShadowOffset: { width: 0, height: 1 },
  textShadowRadius: 4,
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    backgroundColor: '#000000',
    overflow: 'hidden',
  },
  tapArea: {
    ...StyleSheet.absoluteFill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  playBadge: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: 'rgba(0, 0, 0, 0.35)',
    alignItems: 'center',
    justifyContent: 'center',
    paddingLeft: 6,
  },
  bottom: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    flexDirection: 'row',
    alignItems: 'flex-end',
    paddingHorizontal: 16,
    gap: 16,
    // Fades the video behind the text so white copy stays readable on bright frames.
    experimental_backgroundImage: 'linear-gradient(to bottom, rgba(0,0,0,0) 0%, rgba(0,0,0,0.55) 100%)',
    paddingTop: 80,
  },
  details: {
    flex: 1,
    gap: 4,
  },
  title: {
    color: '#FFFFFF',
    fontFamily: Fonts.bold,
    fontSize: 18,
    ...textShadow,
  },
  source: {
    color: 'rgba(255, 255, 255, 0.75)',
    fontFamily: Fonts.medium,
    fontSize: 12,
    ...textShadow,
  },
  caption: {
    color: '#FFFFFF',
    fontFamily: Fonts.regular,
    fontSize: 14,
    lineHeight: 19,
    marginTop: 4,
    ...textShadow,
  },
  tags: {
    flexDirection: 'row',
    gap: 6,
    marginTop: 8,
  },
  tag: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
  },
  tagText: {
    color: '#FFFFFF',
    fontFamily: Fonts.medium,
    fontSize: 12,
  },
  actions: {
    alignItems: 'center',
    gap: 18,
    paddingBottom: 4,
  },
  action: {
    alignItems: 'center',
    gap: 2,
  },
  actionLabel: {
    color: '#FFFFFF',
    fontFamily: Fonts.medium,
    fontSize: 11,
    ...textShadow,
  },
  shadow: textShadow,
  pressed: {
    opacity: 0.6,
  },
  progressTrack: {
    position: 'absolute',
    left: 0,
    right: 0,
    height: 2,
    backgroundColor: 'rgba(255, 255, 255, 0.25)',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#FFFFFF',
  },
});
