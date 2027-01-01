import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { Icon } from '@/components/ui/icon';
import { colors } from '@/theme/colors';
import { radius, spacing } from '@/theme/spacing';
import { typeThemes, type PokemonType } from '@/theme/type-colors';
import { titleCase } from '@/utils/format';

export function TypeBadge({ type, showIcon = true }: { type: PokemonType; showIcon?: boolean }) {
  return (
    <View style={styles.badge}>
      {showIcon && <Icon name={typeThemes[type].icon} size={13} color={typeThemes[type].deep} />}
      <AppText variant="labelSm" numberOfLines={1} maxFontSizeMultiplier={1.3}>
        {titleCase(type)}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: spacing.xs,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: radius.full,
    backgroundColor: colors.glass,
  },
});
