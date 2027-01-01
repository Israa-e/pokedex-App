import { useState } from 'react';
import { Animated, Pressable, type PressableProps, type StyleProp, type ViewStyle } from 'react-native';

import { useReducedMotion } from '@/hooks/use-reduced-motion';
import { motion } from '@/theme/spacing';
import { useNativeDriver } from '@/utils/animation';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

interface Props extends Omit<PressableProps, 'style'> {
  style?: StyleProp<ViewStyle>;
}

/** Scales down while pressed (motion.tap-feedback in theme.md). */
export function PressableScale({ style, onPressIn, onPressOut, ...props }: Props) {
  const [scale] = useState(() => new Animated.Value(1));
  const reduced = useReducedMotion();
  const to = (toValue: number) => {
    if (reduced) return;
    Animated.timing(scale, { toValue, duration: motion.tap, useNativeDriver }).start();
  };
  return (
    <AnimatedPressable
      accessibilityRole="button"
      {...props}
      onPressIn={(event) => {
        to(0.95);
        onPressIn?.(event);
      }}
      onPressOut={(event) => {
        to(1);
        onPressOut?.(event);
      }}
      style={[style, { transform: [{ scale }] }]}
    />
  );
}
