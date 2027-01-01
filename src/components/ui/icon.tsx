import { SymbolView, type SymbolViewProps } from 'expo-symbols';
import { Platform, useWindowDimensions } from 'react-native';

const define = (ios: string, material: string) =>
  ({ ios, android: material, web: material }) as Exclude<SymbolViewProps['name'], string>;

export const icons = {
  back: define('arrow.left', 'arrow_back'),
  forward: define('arrow.right', 'arrow_forward'),
  search: define('magnifyingglass', 'search'),
  close: define('xmark', 'close'),
  heart: define('heart', 'favorite'),
  // Material Symbols has one outline glyph; the filled state is shown with colour and background.
  heartFilled: define('heart.fill', 'favorite'),
  star: define('star.fill', 'star'),
  explore: define('safari', 'explore'),
  home: define('house.fill', 'home'),
  grid: define('square.grid.2x2.fill', 'grid_view'),
  error: define('exclamationmark.triangle', 'warning'),
  empty: define('questionmark.circle', 'help'),
};

interface Props {
  name: Exclude<SymbolViewProps['name'], string>;
  size?: number;
  color: string;
}

export function Icon({ name, size = 18, color }: Props) {
  const { fontScale } = useWindowDimensions();
  // On Android the glyph is text, so it grows with the system font size while its box doesn't,
  // which clips it. Shrink the glyph by the same factor and keep the box.
  const glyph = Platform.OS === 'android' ? size / Math.max(1, fontScale) : size;
  return <SymbolView name={name} size={glyph} tintColor={color} style={{ width: size, height: size }} />;
}
