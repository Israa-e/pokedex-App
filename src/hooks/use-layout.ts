import { useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { MAX_CONTENT_WIDTH, spacing } from '@/theme/spacing';

export const TAB_BAR_HEIGHT = 60;

/** Bottom offset of the floating tab bar, and the space scroll content must leave for it. */
export function useTabBarLayout() {
  const { bottom } = useSafeAreaInsets();
  const offset = Math.max(bottom, spacing.lg);
  return { offset, space: offset + TAB_BAR_HEIGHT + spacing.lg };
}

export function useGrid() {
  const { width, fontScale } = useWindowDimensions();
  const contentWidth = Math.min(width, MAX_CONTENT_WIDTH) - spacing.page * 2;
  const columns = fontScale >= 1.5 ? 1 : width >= 900 ? 4 : width >= 600 ? 3 : 2;
  const itemWidth = Math.floor((contentWidth - spacing.md * (columns - 1)) / columns);
  return { columns, itemWidth };
}
