import { Tabs } from 'expo-router';
import { View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { FloatingTabBar } from '@/components/floating-tab-bar';
import { colors } from '@/theme/colors';

export default function TabsLayout() {
  const { top } = useSafeAreaInsets();
  return (
    <View style={{ flex: 1 }}>
      <Tabs
        tabBar={(props) => <FloatingTabBar {...props} />}
        screenOptions={{ headerShown: false, sceneStyle: { backgroundColor: colors.canvas } }}>
        <Tabs.Screen name="index" options={{ title: 'Home' }} />
        <Tabs.Screen name="pokedex" options={{ title: 'Pokédex' }} />
        <Tabs.Screen name="generations" options={{ title: 'Generations' }} />
        <Tabs.Screen name="favorites" options={{ title: 'Favorites' }} />
      </Tabs>
      {/* Keeps scrolled content from showing behind the status bar. */}
      <View style={{ position: 'absolute', top: 0, left: 0, right: 0, height: top, backgroundColor: colors.canvas }} />
    </View>
  );
}
