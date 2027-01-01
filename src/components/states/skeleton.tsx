import { useEffect, useState } from 'react';
import { Animated, View, type StyleProp, type ViewStyle } from 'react-native';

import { useReducedMotion } from '@/hooks/use-reduced-motion';
import { colors } from '@/theme/colors';
import { radius, spacing } from '@/theme/spacing';
import { useNativeDriver } from '@/utils/animation';

export function Skeleton({ style }: { style?: StyleProp<ViewStyle> }) {
  const [opacity] = useState(() => new Animated.Value(1));
  const reduced = useReducedMotion();
  useEffect(() => {
    if (reduced) return;
    const pulse = Animated.loop(
      Animated.sequence([
        Animated.timing(opacity, { toValue: 0.5, duration: 600, useNativeDriver }),
        Animated.timing(opacity, { toValue: 1, duration: 600, useNativeDriver }),
      ]),
    );
    pulse.start();
    return () => pulse.stop();
  }, [opacity, reduced]);
  return (
    <Animated.View
      style={[{ backgroundColor: colors.outline, borderRadius: radius.card, opacity }, style]}
    />
  );
}

export function GridSkeleton({ itemWidth, count = 4 }: { itemWidth: number; count?: number }) {
  return (
    <View
      accessible
      accessibilityLabel="Loading Pokémon"
      style={{ flexDirection: 'row', flexWrap: 'wrap', gap: spacing.md }}>
      {Array.from({ length: count }, (_, i) => (
        <Skeleton key={i} style={{ width: itemWidth, height: 160 }} />
      ))}
    </View>
  );
}
