import { router } from 'expo-router';
import { FlatList, StyleSheet } from 'react-native';

import { PokemonCard } from '@/components/pokemon/pokemon-card';
import { GridSkeleton } from '@/components/states/skeleton';
import { ErrorState, StateView } from '@/components/states/state-view';
import { AppText } from '@/components/ui/app-text';
import { icons } from '@/components/ui/icon';
import { useTabScreenContent } from '@/components/ui/screen';
import { useFavorites } from '@/context/favorites';
import { useGrid } from '@/hooks/use-layout';
import { useSpeciesIndex, useTypeIndex } from '@/hooks/use-pokemon-list';
import { spacing } from '@/theme/spacing';

export default function Favorites() {
  const favorites = useFavorites();
  const species = useSpeciesIndex();
  const types = useTypeIndex();
  const { columns, itemWidth, onLayout } = useGrid();
  const content = useTabScreenContent();
  const results = (species.data ?? []).filter((p) => favorites.ids.has(p.id));

  let empty;
  if (favorites.ready && favorites.ids.size === 0) {
    empty = (
      <StateView
        icon={icons.heart}
        title="No favorites yet"
        message="Tap the heart on any Pokémon to save it here."
        actionLabel="Browse Pokédex"
        onAction={() => router.navigate('/pokedex')}
      />
    );
  } else if (species.isError) {
    empty = <ErrorState message="Couldn't load Pokémon. Check your connection." onRetry={() => species.refetch()} />;
  } else {
    empty = <GridSkeleton itemWidth={itemWidth} count={columns * 2} />;
  }

  return (
    <FlatList
      // numColumns can't change on a mounted list.
      key={columns}
      data={favorites.ready ? results : []}
      numColumns={columns}
      keyExtractor={(item) => String(item.id)}
      renderItem={({ item }) => (
        <PokemonCard id={item.id} name={item.name} types={types.typesById.get(item.id)} width={itemWidth} />
      )}
      columnWrapperStyle={columns > 1 ? styles.row : undefined}
      contentContainerStyle={[content, styles.content]}
      ListHeaderComponent={
        <AppText variant="headlineLg" accessibilityRole="header" style={styles.title} onLayout={onLayout}>
          Favorites
        </AppText>
      }
      ListEmptyComponent={empty}
    />
  );
}

const styles = StyleSheet.create({
  content: { gap: spacing.md },
  row: { gap: spacing.md },
  title: { textAlign: 'center' },
});
