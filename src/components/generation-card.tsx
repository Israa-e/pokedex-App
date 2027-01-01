import { router } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { PokemonArtwork } from '@/components/pokemon/pokemon-artwork';
import { AppText } from '@/components/ui/app-text';
import { PressableScale } from '@/components/ui/pressable-scale';
import { colors } from '@/theme/colors';
import { radius, shadow, spacing } from '@/theme/spacing';
import type { Generation } from '@/utils/generations';

const blue = [colors.blueSoft, colors.onBlueSoft];
const coral = [colors.coralSoft, colors.onCoralSoft];
const yellow = [colors.yellowSoft, colors.onYellowSoft];
const mint = [colors.mintSoft, colors.onMintSoft];
const lavender = [colors.lavenderSoft, colors.onLavenderSoft];
// Same order as the mockup, with blue added for generation IX.
const TINTS = [coral, yellow, mint, blue, lavender, coral, yellow, mint, blue];

export function GenerationCard({ generation, width }: { generation: Generation; width: number }) {
  const [background, ink] = TINTS[generation.id - 1];
  const artSize = Math.min(72, Math.floor((width - spacing.md * 2) / 2.6));
  return (
    <PressableScale
      accessibilityRole="link"
      accessibilityLabel={`Generation ${generation.roman}, ${generation.region}`}
      onPress={() =>
        router.navigate({ pathname: '/pokedex', params: { gen: String(generation.id), type: '', q: '', fav: '' } })
      }
      style={[styles.card, { width, backgroundColor: background }]}>
      <View style={styles.titles}>
        {/* Smaller on narrow cards so "Generation VIII" stays on one line. */}
        <AppText
          variant={width < 170 ? 'labelLg' : 'titleMd'}
          color={ink}
          numberOfLines={1}
          adjustsFontSizeToFit
          style={styles.title}>
          Generation {generation.roman}
        </AppText>
        <AppText variant="labelSm" color={ink} style={styles.center}>
          {generation.region}
        </AppText>
      </View>
      <View style={styles.art}>
        {generation.starters.map((id, i) => (
          // Overlap slightly so three starters read as one group.
          <View key={id} style={i > 0 && { marginLeft: -artSize * 0.15 }}>
            <PokemonArtwork id={id} size={artSize} />
          </View>
        ))}
      </View>
    </PressableScale>
  );
}

const styles = StyleSheet.create({
  card: {
    minHeight: 150,
    padding: spacing.md,
    gap: spacing.sm,
    borderRadius: radius.card,
    justifyContent: 'space-between',
    boxShadow: shadow.sm,
  },
  titles: { alignItems: 'center' },
  center: { textAlign: 'center' },
  title: { alignSelf: 'stretch', textAlign: 'center' },
  art: { height: 96, flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
});
