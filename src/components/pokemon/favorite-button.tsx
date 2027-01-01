import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

import { Icon, icons } from '@/components/ui/icon';
import { PressableScale } from '@/components/ui/pressable-scale';
import { useFavorites } from '@/context/favorites';
import { colors } from '@/theme/colors';
import { MIN_TOUCH, radius, shadow } from '@/theme/spacing';

interface Props {
  id: number;
  name: string;
  /** Diameter of the visible circle. The touch target is always at least 44. */
  size?: number;
  style?: StyleProp<ViewStyle>;
}

export function FavoriteButton({ id, name, size = 30, style }: Props) {
  const { ids, ready, toggle } = useFavorites();
  const selected = ids.has(id);
  return (
    <PressableScale
      accessibilityLabel={selected ? `Remove ${name} from favorites` : `Add ${name} to favorites`}
      accessibilityState={{ selected, disabled: !ready }}
      aria-pressed={selected}
      disabled={!ready}
      onPress={() => toggle(id)}
      style={[styles.target, style]}>
      <View
        style={[
          styles.circle,
          { width: size, height: size, backgroundColor: selected ? colors.coralDeep : colors.glass },
        ]}>
        <Icon
          name={selected ? icons.heartFilled : icons.heart}
          size={size * 0.56}
          color={selected ? colors.surface : colors.ink}
        />
      </View>
    </PressableScale>
  );
}

const styles = StyleSheet.create({
  target: { width: MIN_TOUCH, height: MIN_TOUCH, alignItems: 'center', justifyContent: 'center' },
  circle: { borderRadius: radius.full, alignItems: 'center', justifyContent: 'center', boxShadow: shadow.sm },
});
