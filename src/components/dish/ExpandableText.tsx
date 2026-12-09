import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/ThemedText';
import { Fonts } from '@/constants/Fonts';

type ExpandableTextProps = {
  children: string;
  /** Lines shown while collapsed. */
  lines?: number;
};

/** Body text clamped to `lines`, with "Read more" / "Show less" only when it overflows. */
export function ExpandableText({ children, lines = 3 }: ExpandableTextProps) {
  const [expanded, setExpanded] = useState(false);
  const [overflows, setOverflows] = useState(false);

  return (
    <View>
      {/* Invisible full-length copy, measured to tell whether the text overflows. */}
      <ThemedText
        themeColor="textSecondary"
        style={[styles.text, styles.measure]}
        aria-hidden
        importantForAccessibility="no-hide-descendants"
        onTextLayout={(e) => setOverflows(e.nativeEvent.lines.length > lines)}
      >
        {children}
      </ThemedText>

      <ThemedText themeColor="textSecondary" style={styles.text} numberOfLines={expanded ? undefined : lines}>
        {children}
      </ThemedText>

      {overflows && (
        <Pressable
          accessibilityRole="button"
          onPress={() => setExpanded((v) => !v)}
          hitSlop={8}
          style={({ pressed }) => [styles.toggle, pressed && { opacity: 0.6 }]}
        >
          <ThemedText type="link" style={styles.toggleText}>
            {expanded ? 'Show less' : 'Read more'}
          </ThemedText>
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  text: {
    fontSize: 14,
    lineHeight: 21,
  },
  measure: {
    position: 'absolute',
    left: 0,
    right: 0,
    opacity: 0,
  },
  toggle: {
    alignSelf: 'flex-start',
    marginTop: 2,
  },
  toggleText: {
    fontFamily: Fonts.semiBold,
  },
});
