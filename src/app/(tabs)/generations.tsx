import { ScrollView, StyleSheet, View } from 'react-native';

import { GenerationCard } from '@/components/generation-card';
import { AppText } from '@/components/ui/app-text';
import { useTabScreenContent } from '@/components/ui/screen';
import { useGrid } from '@/hooks/use-layout';
import { spacing } from '@/theme/spacing';
import { GENERATIONS } from '@/utils/generations';

export default function Generations() {
  const { itemWidth, onLayout } = useGrid();
  const content = useTabScreenContent();
  return (
    <ScrollView contentContainerStyle={[content, styles.content]}>
      <AppText variant="headlineLg" accessibilityRole="header" style={styles.title}>
        Generations
      </AppText>
      <View style={styles.grid} onLayout={onLayout}>
        {GENERATIONS.map((generation) => (
          <GenerationCard key={generation.id} generation={generation} width={itemWidth} />
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { gap: spacing.xl },
  title: { textAlign: 'center' },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.md },
});
