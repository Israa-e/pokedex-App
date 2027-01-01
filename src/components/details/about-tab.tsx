import { StyleSheet, View, useWindowDimensions } from 'react-native';

import { Panel } from './panel';

import type { PokemonResponse, SpeciesResponse } from '@/api/types';
import { AppText } from '@/components/ui/app-text';
import { colors } from '@/theme/colors';
import { radius, spacing } from '@/theme/spacing';
import { themeForType, type PokemonType } from '@/theme/type-colors';
import { cleanFlavorText, formatHeight, formatWeight, titleCase } from '@/utils/format';

interface Props {
  pokemon: PokemonResponse;
  species: SpeciesResponse;
  type: PokemonType | undefined;
}

export function AboutTab({ pokemon, species, type }: Props) {
  // Tiles stack once larger text no longer fits two abreast.
  const tileBasis = 140 * Math.max(1, useWindowDimensions().fontScale);
  // Entries are ordered by game, so the last English one is the most recent.
  const flavor = species.flavor_text_entries.filter((e) => e.language.name === 'en').at(-1);
  const abilities = pokemon.abilities.flatMap((a) =>
    a.ability ? [{ name: a.ability.name, hidden: a.is_hidden }] : [],
  );
  return (
    <View style={styles.container}>
      <AppText color={flavor ? colors.ink : colors.inkMuted}>
        {flavor ? cleanFlavorText(flavor.flavor_text) : 'No description is available yet.'}
      </AppText>
      <View style={styles.tiles}>
        {[
          ['Height', formatHeight(pokemon.height)],
          ['Weight', formatWeight(pokemon.weight)],
        ].map(([label, value]) => (
          <Panel key={label} style={[styles.tile, { flexBasis: tileBasis }]}>
            <AppText variant="labelSm" color={colors.inkMuted}>
              {label}
            </AppText>
            <AppText variant="labelLg">{value}</AppText>
          </Panel>
        ))}
      </View>
      <Panel>
        <AppText variant="labelSm" color={colors.inkMuted}>
          Abilities
        </AppText>
        <View style={styles.abilities}>
          {abilities.length === 0 && <AppText>No abilities recorded.</AppText>}
          {abilities.map((ability, i) => (
            <View
              key={`${ability.name}-${i}`}
              style={[styles.ability, { backgroundColor: ability.hidden ? colors.surfaceLow : themeForType(type).soft }]}>
              <AppText variant="labelLg">
                {titleCase(ability.name)}
                {ability.hidden ? ' (Hidden)' : ''}
              </AppText>
            </View>
          ))}
        </View>
      </Panel>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { gap: spacing.lg },
  tiles: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.md },
  tile: { flexGrow: 1, gap: spacing.xs },
  abilities: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  ability: { paddingHorizontal: spacing.md, paddingVertical: spacing.xs, borderRadius: radius.full },
});
