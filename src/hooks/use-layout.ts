import { useState } from 'react';
import { useWindowDimensions, type LayoutChangeEvent } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { MAX_CONTENT_WIDTH, spacing } from '@/theme/spacing';

export const TAB_BAR_HEIGHT = 60;

/** Bottom offset of the floating tab bar, and the space scroll content must leave for it. */
export function useTabBarLayout() {
  const { bottom } = useSafeAreaInsets();
  const offset = Math.max(bottom, spacing.lg);
  return { offset, space: offset + TAB_BAR_HEIGHT + spacing.lg };
}

/**
 * Column count and card width. Attach `onLayout` to a full-width element: the window width
 * alone is too wide where a scrollbar takes space, which would wrap the grid into one column.
 */
export function useGrid() {
  const { width, fontScale } = useWindowDimensions();
  const [measured, setMeasured] = useState<number>();
  const onLayout = (event: LayoutChangeEvent) => setMeasured(event.nativeEvent.layout.width);
  const contentWidth = measured ?? Math.min(width, MAX_CONTENT_WIDTH) - spacing.page * 2;
  const columns = fontScale >= 1.5 ? 1 : width >= 900 ? 4 : width >= 600 ? 3 : 2;
  const itemWidth = Math.floor((contentWidth - spacing.md * (columns - 1)) / columns);
  return { columns, itemWidth, onLayout };
}
