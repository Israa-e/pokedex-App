import { QueryClientProvider } from '@tanstack/react-query';
import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useSyncExternalStore } from 'react';

import { queryClient } from '@/api/query-client';
import { FavoritesProvider } from '@/context/favorites';
import { colors } from '@/theme/colors';
import { fontAssets } from '@/theme/typography';

SplashScreen.preventAutoHideAsync();

const noSubscription = () => () => {};

export default function RootLayout() {
  const [loaded, error] = useFonts(fontAssets);
  // False during the web server render and hydration, which can't know the screen size.
  const mounted = useSyncExternalStore(noSubscription, () => true, () => false);

  useEffect(() => {
    if (loaded || error) SplashScreen.hideAsync();
  }, [loaded, error]);

  // If a font fails to load, continue with the system font.
  if (!mounted || (!loaded && !error)) return null;

  return (
    <QueryClientProvider client={queryClient}>
      <FavoritesProvider>
        <StatusBar style="dark" />
        <Stack screenOptions={{ contentStyle: { backgroundColor: colors.canvas } }}>
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
          <Stack.Screen name="pokemon/[name]" options={{ headerShown: false }} />
        </Stack>
      </FavoritesProvider>
    </QueryClientProvider>
  );
}
