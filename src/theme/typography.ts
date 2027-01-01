import { Nunito_600SemiBold } from '@expo-google-fonts/nunito/600SemiBold';
import { Nunito_700Bold } from '@expo-google-fonts/nunito/700Bold';
import { PlusJakartaSans_700Bold } from '@expo-google-fonts/plus-jakarta-sans/700Bold';
import { PlusJakartaSans_800ExtraBold } from '@expo-google-fonts/plus-jakarta-sans/800ExtraBold';
import { RedHatMono_700Bold } from '@expo-google-fonts/red-hat-mono/700Bold';
import type { TextStyle } from 'react-native';

export const fontAssets = {
  Nunito_600SemiBold,
  Nunito_700Bold,
  PlusJakartaSans_700Bold,
  PlusJakartaSans_800ExtraBold,
  RedHatMono_700Bold,
};

const heavy = 'PlusJakartaSans_800ExtraBold';
const bold = 'PlusJakartaSans_700Bold';

// The weight is part of each family name, so no fontWeight is set (Android would fake-bold it).
export const typography = {
  display: { fontFamily: heavy, fontSize: 28, lineHeight: 34, letterSpacing: -0.4 },
  headlineLg: { fontFamily: heavy, fontSize: 26, lineHeight: 32, letterSpacing: -0.3 },
  headlineMd: { fontFamily: heavy, fontSize: 20, lineHeight: 26, letterSpacing: -0.2 },
  titleLg: { fontFamily: bold, fontSize: 18, lineHeight: 24 },
  titleMd: { fontFamily: bold, fontSize: 16, lineHeight: 22 },
  bodyMd: { fontFamily: 'Nunito_600SemiBold', fontSize: 14, lineHeight: 20 },
  labelLg: { fontFamily: 'Nunito_700Bold', fontSize: 13, lineHeight: 18, letterSpacing: 0.1 },
  labelSm: { fontFamily: 'Nunito_700Bold', fontSize: 12, lineHeight: 15, letterSpacing: 0.2 },
  mono: { fontFamily: 'RedHatMono_700Bold', fontSize: 13, lineHeight: 16 },
} satisfies Record<string, TextStyle>;

export type TextVariant = keyof typeof typography;
