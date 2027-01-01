import { View } from 'react-native';

import { colors } from '@/theme/colors';

/** Small Poké Ball drawn with views, so it needs no image asset. */
export function Pokeball({ size }: { size: number }) {
  const line = Math.max(2, size * 0.07);
  const button = size * 0.32;
  return (
    <View
      accessible={false}
      style={{
        width: size,
        height: size,
        borderRadius: size / 2,
        borderWidth: line,
        borderColor: colors.ink,
        overflow: 'hidden',
        backgroundColor: colors.surface,
        alignItems: 'center',
        justifyContent: 'center',
      }}>
      <View style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '50%', backgroundColor: colors.coral }} />
      <View style={{ position: 'absolute', left: 0, right: 0, height: line, backgroundColor: colors.ink }} />
      <View
        style={{
          width: button,
          height: button,
          borderRadius: button / 2,
          borderWidth: line,
          borderColor: colors.ink,
          backgroundColor: colors.surface,
        }}
      />
    </View>
  );
}
