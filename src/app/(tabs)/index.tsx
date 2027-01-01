import { router } from 'expo-router';
import { useState } from 'react';
import { ScrollView, StyleSheet, View, useWindowDimensions } from 'react-native';

import { FeaturedCard } from '@/components/pokemon/featured-card';
import { PokemonCard } from '@/components/pokemon/pokemon-card';
import { SearchBar } from '@/components/pokemon/search-bar';
import { TypeChips } from '@/components/pokemon/type-chips';
import { GridSkeleton } from '@/components/states/skeleton';
import { ErrorState, StateView } from '@/components/states/state-view';
import { AppText } from '@/components/ui/app-text';
import { IconButton } from '@/components/ui/icon-button';
import { icons } from '@/components/ui/icon';
import { Pokeball } from '@/components/ui/pokeball';
import { PressableScale } from '@/components/ui/pressable-scale';
import { useTabScreenContent } from '@/components/ui/screen';
import { useGrid } from '@/hooks/use-layout';
import { useSpeciesIndex, useTypeIndex } from '@/hooks/use-pokemon-list';
import { colors } from '@/theme/colors';
import { MIN_TOUCH, radius, shadow, spacing } from '@/theme/spacing';
import type { PokemonType } from '@/theme/type-colors';
import { matchesQuery } from '@/utils/search';

const HIGHLIGHTS = [1, 4, 7, 25];
const TYPE_PREVIEW = 6;
const SEARCH_PREVIEW = 20;

export default function Home() {
  const [query, setQuery] = useState('');
  const [type, setType] = useState<PokemonType | null>(null);
  const species = useSpeciesIndex();
  const types = useTypeIndex();
  const { itemWidth } = useGrid();
  const compact = useWindowDimensions().width < 375;
  const content = useTabScreenContent();
  const searching = query.trim() !== '';

  const matches = (species.data ?? []).filter(
    (p) =>
      (!type || types.typesById.get(p.id)?.includes(type)) &&
      (searching ? matchesQuery(p, query) : type !== null || HIGHLIGHTS.includes(p.id)),
  );
  const visible = matches.slice(0, searching ? SEARCH_PREVIEW : type ? TYPE_PREVIEW : HIGHLIGHTS.length);
  const typesLoading = type !== null && types.isPending;

  const seeAll = () =>
    router.navigate({ pathname: '/pokedex', params: { type: type ?? '', q: query, gen: '' } });

  let grid;
  if (species.isError) {
    grid = <ErrorState message="Couldn't load Pokémon. Check your connection." onRetry={() => species.refetch()} />;
  } else if (species.isPending || typesLoading) {
    grid = <GridSkeleton itemWidth={itemWidth} />;
  } else if (type && types.failed > 0) {
    grid = <ErrorState message="Couldn't load Pokémon types." onRetry={types.refetchFailed} />;
  } else if (visible.length === 0) {
    grid = <StateView title="No Pokémon found" message="Try another name, number or type." />;
  } else {
    grid = (
      <View style={styles.grid}>
        {visible.map((p) => (
          <PokemonCard key={p.id} id={p.id} name={p.name} types={types.typesById.get(p.id)} width={itemWidth} />
        ))}
      </View>
    );
  }

  return (
    <ScrollView
      keyboardShouldPersistTaps="handled"
      keyboardDismissMode="on-drag"
      contentContainerStyle={[content, styles.content]}>
      <View style={styles.header}>
        <View style={styles.avatar}>
          <Pokeball size={36} />
        </View>
        <View style={styles.titles}>
          <AppText variant="labelSm" color={colors.inkMuted}>
            Welcome back, Trainer
          </AppText>
          <AppText variant="display" accessibilityRole="header">
            Pokédex
          </AppText>
        </View>
        <IconButton icon={icons.explore} label="Explore generations" onPress={() => router.navigate('/generations')} />
      </View>

      <SearchBar value={query} onChange={setQuery} />

      {/* Hidden while searching so results aren't pushed below the keyboard. */}
      {!searching && <FeaturedCard compact={compact} />}

      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <AppText variant="headlineMd" accessibilityRole="header" style={styles.sectionTitle}>
            Browse by Type
          </AppText>
          <PressableScale accessibilityRole="link" onPress={seeAll} style={styles.seeAll}>
            <AppText variant="labelLg" color={colors.blueDeep}>
              See All
            </AppText>
          </PressableScale>
        </View>
        <TypeChips selected={type} onSelect={setType} />
      </View>

      {grid}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { gap: spacing.section },
  header: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: radius.full,
    backgroundColor: colors.surfaceLow,
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: shadow.sm,
  },
  titles: { flex: 1 },
  section: { gap: spacing.sm },
  sectionHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  sectionTitle: { flexShrink: 1 },
  seeAll: { minHeight: MIN_TOUCH, minWidth: MIN_TOUCH, alignItems: 'flex-end', justifyContent: 'center' },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.md },
});
