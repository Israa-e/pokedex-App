import { StyleSheet } from 'react-native';
import type { SymbolViewProps } from 'expo-symbols';

import { Icon } from './icon';
import { PressableScale } from './pressable-scale';

import { colors } from '@/theme/colors';
import { MIN_TOUCH, radius, shadow } from '@/theme/spacing';

interface Props {
  icon: Exclude<SymbolViewProps['name'], string>;
  label: string;
  onPress: () => void;
  color?: string;
  background?: string;
  selected?: boolean;
  disabled?: boolean;
}

export function IconButton({ icon, label, onPress, color = colors.ink, background = colors.surface, selected, disabled }: Props) {
  return (
    <PressableScale
      accessibilityLabel={label}
      accessibilityState={{ selected, disabled }}
      aria-pressed={selected}
      disabled={disabled}
      onPress={onPress}
      style={[styles.button, { backgroundColor: background }]}>
      <Icon name={icon} size={22} color={color} />
    </PressableScale>
  );
}

const styles = StyleSheet.create({
  button: {
    width: MIN_TOUCH,
    height: MIN_TOUCH,
    borderRadius: radius.full,
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: shadow.sm,
  },
});
