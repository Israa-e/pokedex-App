import { useEffect, useState } from 'react';
import { Animated, Easing, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { PressableScale } from '@/components/ui/pressable-scale';
import { useReducedMotion } from '@/hooks/use-reduced-motion';
import { colors } from '@/theme/colors';
import { MIN_TOUCH, motion, radius, shadow, spacing } from '@/theme/spacing';
import { useNativeDriver } from '@/utils/animation';

export const DETAIL_TABS = ['About', 'Stats', 'Evolution'] as const;
export type DetailTab = (typeof DETAIL_TABS)[number];

export function SegmentedTabs({ value, onChange }: { value: DetailTab; onChange: (tab: DetailTab) => void }) {
  const index = DETAIL_TABS.indexOf(value);
  const [width, setWidth] = useState(0);
  const [position] = useState(() => new Animated.Value(index));
  const reduced = useReducedMotion();
  const segment = (width - spacing.xs * 2) / DETAIL_TABS.length;

  useEffect(() => {
    Animated.timing(position, {
      toValue: index,
      duration: reduced ? 0 : motion.tab,
      easing: Easing.bezier(0.2, 0, 0, 1),
      useNativeDriver,
    }).start();
  }, [index, position, reduced]);

  return (
    <View style={styles.track} accessibilityRole="tablist" onLayout={(e) => setWidth(e.nativeEvent.layout.width)}>
      {width > 0 && (
        <Animated.View
          style={[styles.indicator, { width: segment, transform: [{ translateX: Animated.multiply(position, segment) }] }]}
        />
      )}
      {DETAIL_TABS.map((tab) => (
        <PressableScale
          key={tab}
          accessibilityRole="tab"
          accessibilityState={{ selected: tab === value }}
          aria-selected={tab === value}
          onPress={() => onChange(tab)}
          style={styles.tab}>
          <AppText variant="labelLg" color={tab === value ? colors.ink : colors.inkMuted} numberOfLines={1} maxFontSizeMultiplier={1.3}>
            {tab}
          </AppText>
        </PressableScale>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  track: { flexDirection: 'row', padding: spacing.xs, borderRadius: radius.full, backgroundColor: colors.surfaceLow },
  indicator: {
    position: 'absolute',
    top: spacing.xs,
    bottom: spacing.xs,
    left: spacing.xs,
    borderRadius: radius.full,
    backgroundColor: colors.surface,
    boxShadow: shadow.sm,
  },
  tab: { flex: 1, minHeight: MIN_TOUCH, alignItems: 'center', justifyContent: 'center' },
});
