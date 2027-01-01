import { router } from 'expo-router';
import { Fragment } from 'react';
import { StyleSheet, View, useWindowDimensions } from 'react-native';

import { Panel } from './panel';

import type { PokemonSummary } from '@/api/types';
import { PokemonArtwork } from '@/components/pokemon/pokemon-artwork';
import { Skeleton } from '@/components/states/skeleton';
import { ErrorState, StateView } from '@/components/states/state-view';
import { AppText } from '@/components/ui/app-text';
import { Icon, icons } from '@/components/ui/icon';
import { PressableScale } from '@/components/ui/pressable-scale';
import { useEvolutionChain } from '@/hooks/use-pokemon';
import { colors } from '@/theme/colors';
import { radius, spacing } from '@/theme/spacing';
import { themeForType, type PokemonType } from '@/theme/type-colors';
import { isLinear, listEvolutions, type Evolution } from '@/utils/evolution';
import { titleCase } from '@/utils/format';

interface Props {
  chainUrl: string | undefined;
  currentId: number;
  type: PokemonType | undefined;
}

export function EvolutionTab({ chainUrl, currentId, type }: Props) {
  const query = useEvolutionChain(chainUrl);
  const { width } = useWindowDimensions();

  if (chainUrl && query.isPending) return <Skeleton style={{ height: 160 }} />;
  if (query.isError) {
    return <ErrorState message="Couldn't load the evolution chain." onRetry={() => query.refetch()} />;
  }
  const evolutions = query.data ? listEvolutions(query.data) : [];
  if (evolutions.length === 0) {
    return <StateView title="No evolutions" message="This Pokémon doesn't evolve." />;
  }

  // Three stages and two arrows share the card width.
  const size = Math.max(40, Math.min(64, Math.floor((Math.min(width, 480) - 72) / 5)));
  const stage = (pokemon: PokemonSummary) => (
    <PressableScale
      accessibilityRole="link"
      accessibilityLabel={titleCase(pokemon.name)}
      accessibilityState={{ selected: pokemon.id === currentId }}
      disabled={pokemon.id === currentId}
      onPress={() => router.push({ pathname: '/pokemon/[name]', params: { name: pokemon.name } })}
      style={styles.stage}>
      <View
        style={[
          styles.tile,
          { width: size + 8, height: size + 8, backgroundColor: themeForType(type).soft },
          pokemon.id === currentId && { borderColor: themeForType(type).deep },
        ]}>
        <PokemonArtwork id={pokemon.id} size={size} />
      </View>
      <AppText
        variant="labelSm"
        style={styles.name}
        numberOfLines={1}
        adjustsFontSizeToFit
        minimumFontScale={0.7}
        maxFontSizeMultiplier={1.3}>
        {titleCase(pokemon.name)}
      </AppText>
    </PressableScale>
  );
  const arrow = ({ condition }: Evolution) => (
    <View style={styles.arrow}>
      <Icon name={icons.forward} size={16} color={themeForType(type).deep} />
      <AppText variant="labelSm" color={colors.inkMuted} style={styles.center} maxFontSizeMultiplier={1.3}>
        {condition}
      </AppText>
    </View>
  );

  return (
    <Panel>
      <AppText variant="titleLg" accessibilityRole="header">
        Evolution Chain
      </AppText>
      {query.data && isLinear(query.data) ? (
        <View style={styles.row}>
          {stage(evolutions[0].from)}
          {evolutions.map((step) => (
            <Fragment key={step.to.id}>
              {arrow(step)}
              {stage(step.to)}
            </Fragment>
          ))}
        </View>
      ) : (
        // Branching chains (such as Eevee's) list one step per row.
        evolutions.map((step) => (
          <View key={`${step.from.id}-${step.to.id}`} style={styles.row}>
            {stage(step.from)}
            {arrow(step)}
            {stage(step.to)}
          </View>
        ))
      )}
    </Panel>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs },
  stage: { flex: 3, alignItems: 'center', gap: spacing.xs },
  tile: {
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.base,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  arrow: { flex: 2, alignItems: 'center', gap: spacing.xs },
  center: { textAlign: 'center' },
  name: { alignSelf: 'stretch', textAlign: 'center' },
});
