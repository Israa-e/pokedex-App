import { useEffect, useState } from 'react';
import { Animated, StyleSheet, View } from 'react-native';

import { Panel } from './panel';

import type { PokemonResponse } from '@/api/types';
import { StateView } from '@/components/states/state-view';
import { AppText } from '@/components/ui/app-text';
import { useReducedMotion } from '@/hooks/use-reduced-motion';
import { colors } from '@/theme/colors';
import { motion, radius, spacing } from '@/theme/spacing';
import { themeForType, type PokemonType } from '@/theme/type-colors';
import { titleCase } from '@/utils/format';

const LABELS: Record<string, string> = {
  hp: 'HP',
  'special-attack': 'Sp. Atk',
  'special-defense': 'Sp. Def',
};
const MAX_STAT = 255;

export function StatsTab({ pokemon, type }: { pokemon: PokemonResponse; type: PokemonType | undefined }) {
  const reduced = useReducedMotion();
  const [progress] = useState(() => new Animated.Value(0));
  const theme = themeForType(type);

  useEffect(() => {
    Animated.timing(progress, { toValue: 1, duration: reduced ? 0 : motion.tab, useNativeDriver: false }).start();
  }, [progress, reduced]);

  if (pokemon.stats.length === 0) {
    return <StateView title="No stats yet" message="Base stats aren't available for this Pokémon." />;
  }
  const total = pokemon.stats.reduce((sum, s) => sum + s.base_stat, 0);
  return (
    <Panel>
      <View style={styles.header}>
        <AppText variant="titleLg" accessibilityRole="header">
          Base Stats
        </AppText>
        <AppText variant="mono" color={colors.onMintSoft}>
          Total {total}
        </AppText>
      </View>
      {pokemon.stats.map(({ stat, base_stat }) => {
        const label = LABELS[stat.name] ?? titleCase(stat.name);
        const width = `${Math.min(100, (base_stat / MAX_STAT) * 100)}%`;
        return (
          <View key={stat.name} style={styles.row} accessible accessibilityLabel={`${label} ${base_stat}`}>
            <AppText variant="labelLg" color={colors.inkMuted} style={styles.label} maxFontSizeMultiplier={1.3}>
              {label}
            </AppText>
            <AppText variant="mono" style={styles.value} maxFontSizeMultiplier={1.3}>
              {base_stat}
            </AppText>
            <View style={styles.track}>
              <Animated.View
                style={[
                  styles.bar,
                  {
                    width: progress.interpolate({ inputRange: [0, 1], outputRange: ['0%', width] }),
                    backgroundImage: `linear-gradient(90deg, ${theme.base}, ${theme.deep})`,
                  },
                ]}
              />
            </View>
          </View>
        );
      })}
    </Panel>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between' },
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  label: { width: '23%' },
  value: { width: '14%' },
  track: { flex: 1, height: 10, borderRadius: radius.full, backgroundColor: colors.surfaceLow, overflow: 'hidden' },
  bar: { height: '100%', borderRadius: radius.full },
});
