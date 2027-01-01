import { Text, type TextProps } from 'react-native';

import { colors } from '@/theme/colors';
import { typography, type TextVariant } from '@/theme/typography';

interface Props extends TextProps {
  variant?: TextVariant;
  color?: string;
}

export function AppText({ variant = 'bodyMd', color = colors.ink, style, ...props }: Props) {
  return (
    <Text maxFontSizeMultiplier={1.6} {...props} style={[typography[variant], { color }, style]} />
  );
}
