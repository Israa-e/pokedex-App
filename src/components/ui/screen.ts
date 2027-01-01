import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { ViewStyle } from 'react-native';

import { useTabBarLayout } from '@/hooks/use-layout';
import { MAX_CONTENT_WIDTH, spacing } from '@/theme/spacing';

/** Scroll content padding for a tab screen: safe area on top, floating tab bar below. */
export function useTabScreenContent(): ViewStyle {
  const { top } = useSafeAreaInsets();
  const { space } = useTabBarLayout();
  return {
    width: '100%',
    maxWidth: MAX_CONTENT_WIDTH,
    alignSelf: 'center',
    paddingHorizontal: spacing.page,
    paddingTop: top + spacing.lg,
    paddingBottom: space,
  };
}
