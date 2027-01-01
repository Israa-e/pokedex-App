import { router, useLocalSearchParams } from 'expo-router';
import { useMemo, useState } from 'react';
import { FlatList, StyleSheet, View } from 'react-native';

import { PokemonCard } from '@/components/pokemon/pokemon-card';
import { SearchBar } from '@/components/pokemon/search-bar';
import { TypeChips } from '@/components/pokemon/type-chips';
import { GridSkeleton } from '@/components/states/skeleton';
import { ErrorState, StateView } from '@/components/states/state-view';
import { AppText } from '@/components/ui/app-text';
import { Icon, icons } from '@/components/ui/icon';
import { PressableScale } from '@/components/ui/pressable-scale';
import { useTabScreenContent } from '@/components/ui/screen';
import { useFavorites } from '@/context/favorites';
import { useGrid } from '@/hooks/use-layout';
import { useSpeciesIndex, useTypeIndex } from '@/hooks/use-pokemon-list';
import { colors } from '@/theme/colors';
import { MIN_TOUCH, radius, spacing } from '@/theme/spacing';
import { isPokemonType } from '@/theme/type-colors';
import { findGeneration } from '@/utils/generations';
import { matchesQuery } from '@/utils/search';

export default function Pokedex() {
  const params = useLocalSearchParams<{ type?: string; gen?: string; q?: string; fav?: string }>();
  const type = isPokemonType(params.type) ? params.type : null;
  const generation = findGeneration(Number(params.gen));
  const onlyFavorites = params.fav === '1';
  const favorites = useFavorites();

  const [query, setQuery] = useState(params.q ?? '');
  // Take over a query passed in by another screen.
  const [paramQuery, setParamQuery] = useState(params.q);
  if (params.q !== paramQuery) {
    setParamQuery(params.q);
    setQuery(params.q ?? '');
  }

  const species = useSpeciesIndex();
  const types = useTypeIndex();
  const { columns, itemWidth, onLayout } = useGrid();
  const content = useTabScreenContent();

  const results = useMemo(
    () =>
      (species.data ?? []).filter(
        (p) =>
          (!onlyFavorites || favorites.ids.has(p.id)) &&
          (!generation || (p.id >= generation.first && p.id <= generation.last)) &&
          (!type || types.typesById.get(p.id)?.includes(type)) &&
          matchesQuery(p, query),
      ),
    [species.data, types.typesById, generation, type, query, onlyFavorites, favorites.ids],
  );

  const loading =
    species.isPending || (type !== null && types.isPending) || (onlyFavorites && !favorites.ready);
  const typeError = type !== null && types.failed > 0;

  const header = (
    <View style={styles.header} onLayout={onLayout}>
      <AppText variant="headlineLg" accessibilityRole="header" style={styles.title}>
        Pokédex
      </AppText>
      <SearchBar value={query} onChange={setQuery} />
      <TypeChips
        selected={type}
        onSelect={(next) => router.setParams({ type: next ?? '' })}
        favorites={{
          selected: onlyFavorites,
          onToggle: () => router.setParams({ fav: onlyFavorites ? '' : '1' }),
        }}
      />
      {generation && (
        <PressableScale
          accessibilityLabel={`Remove generation ${generation.roman} filter`}
          onPress={() => router.setParams({ gen: '' })}
          style={styles.filter}>
          <AppText variant="labelLg" color={colors.onBlueSoft}>
            Generation {generation.roman} · {generation.region}
          </AppText>
          <Icon name={icons.close} size={16} color={colors.onBlueSoft} />
        </PressableScale>
      )}
      {!loading && !species.isError && !typeError && (
        <AppText variant="labelSm" color={colors.inkMuted} accessibilityLiveRegion="polite">
          {results.length} Pokémon
        </AppText>
      )}
      {!type && types.failed > 0 && (
        <PressableScale onPress={types.refetchFailed} style={styles.filter}>
          <AppText variant="labelLg" color={colors.onBlueSoft}>
            Some types didn’t load. Tap to retry.
          </AppText>
        </PressableScale>
      )}
    </View>
  );

  let empty;
  if (species.isError) {
    empty = <ErrorState message="Couldn't load Pokémon. Check your connection." onRetry={() => species.refetch()} />;
  } else if (loading) {
    empty = <GridSkeleton itemWidth={itemWidth} count={columns * 3} />;
  } else if (typeError) {
    empty = <ErrorState message="Couldn't load Pokémon types." onRetry={types.refetchFailed} />;
  } else if (onlyFavorites && favorites.ids.size === 0) {
    empty = <StateView title="No favorites yet" message="Tap the heart on any Pokémon to save it here." />;
  } else {
    empty = <StateView title="No Pokémon found" message="Try another name, number or filter." />;
  }

  return (
    <FlatList
      // numColumns can't change on a mounted list.
      key={columns}
      data={loading || species.isError || typeError ? [] : results}
      numColumns={columns}
      keyExtractor={(item) => String(item.id)}
      renderItem={({ item }) => (
        <PokemonCard id={item.id} name={item.name} types={types.typesById.get(item.id)} width={itemWidth} />
      )}
      columnWrapperStyle={columns > 1 ? styles.row : undefined}
      contentContainerStyle={[content, styles.content]}
      ListHeaderComponent={header}
      ListEmptyComponent={empty}
      initialNumToRender={8}
      windowSize={7}
      keyboardShouldPersistTaps="handled"
      keyboardDismissMode="on-drag"
    />
  );
}

const styles = StyleSheet.create({
  content: { gap: spacing.md },
  row: { gap: spacing.md },
  header: { gap: spacing.md },
  title: { textAlign: 'center' },
  filter: {
    flexDirection: 'row',
    alignSelf: 'flex-start',
    alignItems: 'center',
    gap: spacing.sm,
    minHeight: MIN_TOUCH,
    paddingHorizontal: spacing.lg,
    borderRadius: radius.full,
    backgroundColor: colors.blueSoft,
  },
});
