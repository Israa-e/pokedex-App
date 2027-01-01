import { Platform } from 'react-native';

/** The web has no native animation driver. */
export const useNativeDriver = Platform.OS !== 'web';
