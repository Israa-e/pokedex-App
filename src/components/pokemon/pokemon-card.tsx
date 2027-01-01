import { router } from 'expo-router';
import { memo } from 'react';
import { StyleSheet, View, useWindowDimensions } from 'react-native';

import { FavoriteButton } from './favorite-button';
import { PokemonArtwork } from './pokemon-artwork';
import { TypeBadge } from './type-badge';

import { AppText } from '@/components/ui/app-text';
import { PressableScale } from '@/components/ui/pressable-scale';
import { radius, shadow, spacing } from '@/theme/spacing';
import { themeForType, type PokemonType } from '@/theme/type-colors';
import { formatNumber, titleCase } from '@/utils/format';

interface Props {
  id: number;
  name: string;
  types: PokemonType[] | undefined;
  width: number;
}

function Card({ id, name, types, width }: Props) {
  const theme = themeForType(types?.[0]);
  const title = titleCase(name);
  const artSize = Math.min(88, Math.round(width * 0.5));
  // The heart sits just above the type pill, whose height follows the text size.
  const favoriteBottom = 25 + 15 * Math.min(useWindowDimensions().fontScale, 1.3);
  const narrow = width < 150;
  return (
    <View style={{ width }}>
      <PressableScale
        accessibilityRole="link"
        accessibilityLabel={`${title}, number ${id}${types ? `, ${types.join(' and ')} type` : ''}`}
        onPress={() => router.push({ pathname: '/pokemon/[name]', params: { name } })}
        style={[
          styles.card,
          narrow && styles.cardNarrow,
          { backgroundImage: `linear-gradient(135deg, ${theme.soft}, ${theme.base})` },
        ]}>
        <View style={styles.heading}>
          <AppText variant="labelLg" maxFontSizeMultiplier={1.3} style={styles.name}>
            {title}
          </AppText>
          <AppText variant="mono" maxFontSizeMultiplier={1.3}>
            {formatNumber(id)}
          </AppText>
        </View>
        <View style={styles.footer}>
          <View style={styles.badge}>{types && <TypeBadge type={types[0]} showIcon={false} />}</View>
          {/* On narrow cards the transparent edge of the artwork may tuck under the pill. */}
          <View style={narrow && styles.artNarrow}>
            <PokemonArtwork id={id} size={artSize} />
          </View>
        </View>
      </PressableScale>
      {/* A sibling of the card, because buttons can't be nested. */}
      <FavoriteButton id={id} name={title} style={[styles.favorite, { bottom: favoriteBottom }]} />
    </View>
  );
}

export const PokemonCard = memo(Card);

const styles = StyleSheet.create({
  card: {
    flexGrow: 1,
    minHeight: 160,
    padding: spacing.md,
    borderRadius: radius.card,
    justifyContent: 'space-between',
    gap: spacing.sm,
    boxShadow: shadow.sm,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.6)',
    overflow: 'hidden',
  },
  cardNarrow: { paddingHorizontal: 9 },
  heading: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', columnGap: spacing.xs },
  name: { flexShrink: 1 },
  footer: { flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-between' },
  badge: { zIndex: 1 },
  artNarrow: { marginLeft: -16 },
  favorite: { position: 'absolute', left: spacing.xs },
});
