import { useState } from 'react';
import { StyleSheet, TextInput, View } from 'react-native';

import { Icon, icons } from '@/components/ui/icon';
import { PressableScale } from '@/components/ui/pressable-scale';
import { colors } from '@/theme/colors';
import { MIN_TOUCH, radius, shadow, spacing } from '@/theme/spacing';
import { typography } from '@/theme/typography';

interface Props {
  value: string;
  onChange: (value: string) => void;
}

export function SearchBar({ value, onChange }: Props) {
  const [focused, setFocused] = useState(false);
  return (
    <View style={[styles.bar, focused && styles.focused]}>
      <Icon name={icons.search} size={22} color={colors.blue} />
      <TextInput
        value={value}
        onChangeText={onChange}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        placeholder="Search Pokémon or #006"
        placeholderTextColor={colors.inkMuted}
        accessibilityLabel="Search Pokémon by name or number"
        autoCapitalize="none"
        autoCorrect={false}
        returnKeyType="search"
        maxFontSizeMultiplier={1.4}
        style={styles.input}
      />
      {value !== '' && (
        <PressableScale accessibilityLabel="Clear search" onPress={() => onChange('')} style={styles.clear}>
          <Icon name={icons.close} size={18} color={colors.inkMuted} />
        </PressableScale>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    minHeight: 52,
    paddingLeft: spacing.lg,
    paddingRight: spacing.xs,
    borderRadius: radius.full,
    backgroundColor: colors.surface,
    borderWidth: 2,
    borderColor: colors.outline,
    boxShadow: shadow.sm,
  },
  focused: { borderColor: colors.blue },
  input: {
    flex: 1,
    minWidth: 0,
    minHeight: MIN_TOUCH,
    ...typography.bodyMd,
    lineHeight: undefined,
    color: colors.ink,
    // The focused bar shows the ring instead of the browser outline.
    outlineWidth: 0,
  },
  clear: { width: MIN_TOUCH, height: MIN_TOUCH, alignItems: 'center', justifyContent: 'center' },
});
