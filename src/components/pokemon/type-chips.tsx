import { ScrollView, StyleSheet } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { Icon, icons } from '@/components/ui/icon';
import { Pokeball } from '@/components/ui/pokeball';
import { PressableScale } from '@/components/ui/pressable-scale';
import { colors } from '@/theme/colors';
import { MIN_TOUCH, radius, shadow, spacing } from '@/theme/spacing';
import { POKEMON_TYPES, typeThemes, type PokemonType } from '@/theme/type-colors';
import { titleCase } from '@/utils/format';

interface Props {
  selected: PokemonType | null;
  onSelect: (type: PokemonType | null) => void;
  /** Adds a Favorites chip, which combines with the selected type. */
  favorites?: { selected: boolean; onToggle: () => void };
}

export function TypeChips({ selected, onSelect, favorites }: Props) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
      style={styles.scroll}
      contentContainerStyle={styles.content}>
      {favorites && (
        <PressableScale
          accessibilityState={{ selected: favorites.selected }}
          aria-pressed={favorites.selected}
          onPress={favorites.onToggle}
          style={[styles.chip, { backgroundColor: favorites.selected ? colors.ink : colors.coralSoft }]}>
          <Icon
            name={favorites.selected ? icons.heartFilled : icons.heart}
            size={16}
            color={favorites.selected ? colors.surface : colors.coralDeep}
          />
          <AppText variant="labelLg" color={favorites.selected ? colors.surface : colors.ink}>
            Favorites
          </AppText>
        </PressableScale>
      )}
      {([null, ...POKEMON_TYPES] as const).map((type) => {
        const active = type === selected;
        const color = active ? colors.surface : colors.ink;
        return (
          <PressableScale
            key={type ?? 'all'}
            accessibilityState={{ selected: active }}
            aria-pressed={active}
            onPress={() => onSelect(type)}
            style={[
              styles.chip,
              { backgroundColor: active ? colors.ink : type ? typeThemes[type].soft : colors.surface },
            ]}>
            {type ? (
              <Icon name={typeThemes[type].icon} size={16} color={active ? colors.surface : typeThemes[type].deep} />
            ) : (
              <Pokeball size={16} />
            )}
            <AppText variant="labelLg" color={color}>
              {type ? titleCase(type) : 'All'}
            </AppText>
          </PressableScale>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  // Bleeds to the screen edges so chips scroll past the page margin.
  scroll: { marginHorizontal: -spacing.page, flexGrow: 0 },
  content: { paddingHorizontal: spacing.page, gap: spacing.sm, paddingVertical: spacing.xs },
  chip: {
    minHeight: MIN_TOUCH,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    paddingHorizontal: spacing.lg,
    borderRadius: radius.full,
    boxShadow: shadow.sm,
  },
});
