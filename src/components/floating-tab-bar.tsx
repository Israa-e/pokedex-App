import type { Tabs } from 'expo-router';
import type { ComponentProps } from 'react';
import { useEffect, useState } from 'react';
import { Keyboard, StyleSheet, View, useWindowDimensions } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { Icon, icons } from '@/components/ui/icon';
import { Pokeball } from '@/components/ui/pokeball';
import { PressableScale } from '@/components/ui/pressable-scale';
import { TAB_BAR_HEIGHT, useTabBarLayout } from '@/hooks/use-layout';
import { colors } from '@/theme/colors';
import { MIN_TOUCH, radius, shadow, spacing } from '@/theme/spacing';

type TabBarProps = Parameters<NonNullable<ComponentProps<typeof Tabs>['tabBar']>>[0];

const ITEMS: Record<string, { label: string; icon?: (typeof icons)[keyof typeof icons] }> = {
  index: { label: 'Home', icon: icons.home },
  pokedex: { label: 'Pokédex' },
  generations: { label: 'Generations', icon: icons.grid },
  favorites: { label: 'Favorites', icon: icons.heart },
};

/** True while the on-screen keyboard is open, so the bar doesn't float on top of it. */
function useKeyboardVisible() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const show = Keyboard.addListener('keyboardDidShow', () => setVisible(true));
    const hide = Keyboard.addListener('keyboardDidHide', () => setVisible(false));
    return () => {
      show.remove();
      hide.remove();
    };
  }, []);
  return visible;
}

export function FloatingTabBar({ state, emitter, navigateToTab }: TabBarProps) {
  const { offset } = useTabBarLayout();
  const { width } = useWindowDimensions();
  const narrow = width < 360;
  // Four labelled items don't fit on a phone, so only the selected one shows its label.
  const allLabels = width >= 430 + spacing.page * 2;
  const keyboardVisible = useKeyboardVisible();
  if (keyboardVisible) return null;
  return (
    <View style={[styles.wrapper, { bottom: offset }, narrow && styles.wrapperNarrow]}>
      <View style={styles.bar} accessibilityRole="tablist">
        {state.routes.map((route, index) => {
          const item = ITEMS[route.name];
          if (!item) return null;
          const focused = state.index === index;
          const color = focused ? colors.ink : colors.surface;
          return (
            <PressableScale
              key={route.key}
              accessibilityRole="tab"
              accessibilityState={{ selected: focused }}
              aria-selected={focused}
              accessibilityLabel={item.label}
              onPress={() => {
                const event = emitter.emit({ type: 'tabPress', target: route.key, canPreventDefault: true });
                if (!focused && !event.defaultPrevented) navigateToTab(route.key);
              }}
              style={[styles.item, focused && styles.itemFocused]}>
              {item.icon ? <Icon name={item.icon} size={17} color={color} /> : <Pokeball size={16} />}
              {(focused || allLabels) && (
                <AppText
                  variant="labelSm"
                  color={color}
                  numberOfLines={1}
                  maxFontSizeMultiplier={1.15}
                  style={styles.label}>
                  {item.label}
                </AppText>
              )}
            </PressableScale>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    position: 'absolute',
    left: spacing.page,
    right: spacing.page,
    alignItems: 'center',
    pointerEvents: 'box-none',
  },
  wrapperNarrow: { left: spacing.md, right: spacing.md },
  label: { flexShrink: 1 },
  bar: {
    width: '100%',
    maxWidth: 440,
    height: TAB_BAR_HEIGHT,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    paddingHorizontal: spacing.sm,
    borderRadius: radius.full,
    backgroundColor: colors.ink,
    boxShadow: shadow.lg,
  },
  item: {
    minHeight: MIN_TOUCH,
    minWidth: MIN_TOUCH,
    justifyContent: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    paddingHorizontal: 10,
    flexShrink: 1,
    borderRadius: radius.full,
  },
  itemFocused: { backgroundColor: colors.yellow },
});
