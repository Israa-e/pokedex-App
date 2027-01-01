import { router, Stack, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { ScrollView, StyleSheet, View, useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ApiError } from '@/api/client';
import { AboutTab } from '@/components/details/about-tab';
import { EvolutionTab } from '@/components/details/evolution-tab';
import { SegmentedTabs, type DetailTab } from '@/components/details/segmented-tabs';
import { StatsTab } from '@/components/details/stats-tab';
import { FavoriteButton } from '@/components/pokemon/favorite-button';
import { PokemonArtwork } from '@/components/pokemon/pokemon-artwork';
import { TypeBadge } from '@/components/pokemon/type-badge';
import { Skeleton } from '@/components/states/skeleton';
import { ErrorState, StateView } from '@/components/states/state-view';
import { AppText } from '@/components/ui/app-text';
import { icons } from '@/components/ui/icon';
import { IconButton } from '@/components/ui/icon-button';
import { usePokemonDetails } from '@/hooks/use-pokemon';
import { colors } from '@/theme/colors';
import { MAX_CONTENT_WIDTH, MIN_TOUCH, radius, shadow, spacing } from '@/theme/spacing';
import { isPokemonType, themeForType } from '@/theme/type-colors';
import { formatNumber, titleCase } from '@/utils/format';

const OVERLAP = 56;

const goBack = () => (router.canGoBack() ? router.back() : router.replace('/'));

export default function PokemonScreen() {
  const params = useLocalSearchParams<{ name: string }>();
  const name = (params.name ?? '').toLowerCase();
  const { species, pokemon } = usePokemonDetails(name);
  const [tab, setTab] = useState<DetailTab>('About');
  const insets = useSafeAreaInsets();
  const { width, height } = useWindowDimensions();
  const artSize = Math.round(Math.min(width * 0.52, height * 0.3, 240));

  const back = <IconButton icon={icons.back} label="Go back" onPress={goBack} />;
  const error = species.error ?? pokemon.error;

  if (error || !species.data || !pokemon.data) {
    const notFound = error instanceof ApiError && error.status === 404;
    return (
      <View style={[styles.fallback, { paddingTop: insets.top + spacing.lg }]}>
        <Stack.Screen options={{ title: titleCase(name) }} />
        {back}
        {notFound || name === '' ? (
          <StateView title="Pokémon not found" message="There's no Pokémon by that name or number." />
        ) : error ? (
          <ErrorState
            message="Couldn't load this Pokémon. Check your connection."
            onRetry={() => (species.isError ? species.refetch() : pokemon.refetch())}
          />
        ) : (
          <View accessible accessibilityLabel="Loading Pokémon" style={styles.skeletons}>
            <Skeleton style={{ height: 44, width: '60%' }} />
            <Skeleton style={{ height: artSize, width: artSize, alignSelf: 'center' }} />
            <Skeleton style={{ height: 52 }} />
            <Skeleton style={{ height: 160 }} />
          </View>
        )}
      </View>
    );
  }

  const types = pokemon.data.types.map((t) => t.type.name).filter(isPokemonType);
  const theme = themeForType(types[0]);
  const title = titleCase(species.data.name);
  const genus = species.data.genera.find((g) => g.language.name === 'en')?.genus;

  return (
    <View style={[styles.screen, { backgroundImage: `linear-gradient(180deg, ${theme.base}, ${theme.deep})` }]}>
      <Stack.Screen options={{ title }} />
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={[styles.hero, { paddingTop: insets.top + spacing.lg }]}>
          <View style={styles.ring} />
          <View style={styles.spread}>
            {back}
            <FavoriteButton id={species.data.id} name={title} size={MIN_TOUCH} />
          </View>
          <View style={styles.spread}>
            <AppText variant="display" accessibilityRole="header" style={styles.shrink}>
              {title}
            </AppText>
            <View style={styles.number}>
              <AppText variant="mono">{formatNumber(species.data.id)}</AppText>
            </View>
          </View>
          <View style={styles.spread}>
            <View style={styles.types}>
              {types.map((type) => (
                <TypeBadge key={type} type={type} />
              ))}
            </View>
            {genus && (
              <View style={styles.genus}>
                <AppText variant="labelLg">{genus}</AppText>
              </View>
            )}
          </View>
          <View style={styles.art}>
            <PokemonArtwork id={species.data.id} size={artSize} label={title} />
          </View>
        </View>
        <View style={[styles.sheet, { paddingBottom: insets.bottom + spacing.section }]}>
          <SegmentedTabs value={tab} onChange={setTab} />
          {tab === 'About' && <AboutTab pokemon={pokemon.data} species={species.data} type={types[0]} />}
          {tab === 'Stats' && <StatsTab pokemon={pokemon.data} type={types[0]} />}
          {tab === 'Evolution' && (
            <EvolutionTab chainUrl={species.data.evolution_chain?.url} currentId={species.data.id} type={types[0]} />
          )}
        </View>
      </ScrollView>
    </View>
  );
}

const column = { width: '100%', maxWidth: MAX_CONTENT_WIDTH / 2, alignSelf: 'center' } as const;

const styles = StyleSheet.create({
  fallback: { ...column, flex: 1, paddingHorizontal: spacing.page, gap: spacing.lg, alignItems: 'stretch' },
  skeletons: { gap: spacing.lg },
  screen: { flex: 1, overflow: 'hidden' },
  scroll: { flexGrow: 1 },
  hero: { ...column, paddingHorizontal: spacing.page, gap: spacing.md, zIndex: 1 },
  ring: {
    position: 'absolute',
    top: -48,
    right: -48,
    width: 224,
    height: 224,
    borderRadius: 112,
    borderWidth: 24,
    borderColor: 'rgba(255,255,255,0.18)',
  },
  spread: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: spacing.sm },
  shrink: { flexShrink: 1 },
  number: { paddingHorizontal: spacing.md, paddingVertical: spacing.xs, borderRadius: radius.full, backgroundColor: colors.glass },
  types: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  genus: { paddingHorizontal: spacing.md, paddingVertical: spacing.xs, borderRadius: radius.full, backgroundColor: colors.glass },
  art: { alignItems: 'center', marginBottom: -OVERLAP },
  sheet: {
    ...column,
    flexGrow: 1,
    gap: spacing.xl,
    paddingTop: OVERLAP + spacing.sm,
    paddingHorizontal: spacing.page,
    borderTopLeftRadius: radius.sheet,
    borderTopRightRadius: radius.sheet,
    backgroundColor: colors.canvas,
    boxShadow: shadow.lg,
  },
});
