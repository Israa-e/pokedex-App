import { router } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { FavoriteButton } from './favorite-button';
import { PokemonArtwork } from './pokemon-artwork';
import { TypeBadge } from './type-badge';

import { AppText } from '@/components/ui/app-text';
import { Icon, icons } from '@/components/ui/icon';
import { PressableScale } from '@/components/ui/pressable-scale';
import { colors } from '@/theme/colors';
import { radius, shadow, spacing } from '@/theme/spacing';
import { formatNumber } from '@/utils/format';

const FEATURED = { id: 6, name: 'charizard', title: 'Charizard', types: ['fire', 'flying'] } as const;

export function FeaturedCard({ compact }: { compact: boolean }) {
  return (
    <View>
      <PressableScale
        accessibilityRole="link"
        accessibilityLabel={`Featured: ${FEATURED.title}. Inspect card`}
        onPress={() => router.push({ pathname: '/pokemon/[name]', params: { name: FEATURED.name } })}
        style={[styles.card, compact && styles.cardCompact]}>
        <View style={styles.ring} />
        <View style={styles.info}>
          <View style={styles.row}>
            <View style={styles.pill}>
              <Icon name={icons.star} size={13} color={colors.coralDeep} />
              <AppText variant="labelSm">Featured</AppText>
            </View>
            <AppText variant="mono">{formatNumber(FEATURED.id)}</AppText>
          </View>
          <AppText variant={compact ? 'headlineMd' : 'headlineLg'} numberOfLines={1}>
            {FEATURED.title}
          </AppText>
          <View style={styles.row}>
            {FEATURED.types.map((type) => (
              <TypeBadge key={type} type={type} />
            ))}
          </View>
          <View style={styles.row}>
            <AppText variant="labelLg">Inspect Card</AppText>
            <Icon name={icons.forward} size={16} color={colors.ink} />
          </View>
        </View>
        <PokemonArtwork id={FEATURED.id} size={compact ? 104 : 136} />
      </PressableScale>
      <FavoriteButton id={FEATURED.id} name={FEATURED.title} size={34} style={styles.favorite} />
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.sm,
    padding: spacing.xl,
    borderRadius: radius.card,
    overflow: 'hidden',
    boxShadow: shadow.md,
    backgroundImage: `linear-gradient(135deg, ${colors.coral}, ${colors.yellow})`,
  },
  cardCompact: { padding: spacing.lg },
  ring: {
    position: 'absolute',
    right: -40,
    bottom: -40,
    width: 176,
    height: 176,
    borderRadius: 88,
    borderWidth: 18,
    borderColor: colors.glassRing,
  },
  info: { flex: 1, gap: spacing.sm },
  row: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: spacing.xs },
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: radius.full,
    backgroundColor: colors.glass,
  },
  favorite: { position: 'absolute', top: spacing.sm, right: spacing.sm },
});
