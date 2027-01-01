import { StyleSheet, View } from 'react-native';
import type { SymbolViewProps } from 'expo-symbols';

import { AppText } from '@/components/ui/app-text';
import { Icon, icons } from '@/components/ui/icon';
import { PressableScale } from '@/components/ui/pressable-scale';
import { colors } from '@/theme/colors';
import { MIN_TOUCH, radius, shadow, spacing } from '@/theme/spacing';

interface Props {
  title: string;
  message: string;
  icon?: Exclude<SymbolViewProps['name'], string>;
  actionLabel?: string;
  onAction?: () => void;
}

export function StateView({ title, message, icon = icons.empty, actionLabel, onAction }: Props) {
  return (
    <View style={styles.card} accessibilityLiveRegion="polite">
      <Icon name={icon} size={36} color={colors.inkMuted} />
      <AppText variant="titleLg" style={styles.text}>
        {title}
      </AppText>
      <AppText color={colors.inkMuted} style={styles.text}>
        {message}
      </AppText>
      {onAction && (
        <PressableScale onPress={onAction} style={styles.button}>
          <AppText variant="labelLg" color={colors.surface}>
            {actionLabel}
          </AppText>
        </PressableScale>
      )}
    </View>
  );
}

export const ErrorState = ({ message, onRetry }: { message: string; onRetry: () => void }) => (
  <StateView
    icon={icons.error}
    title="Something went wrong"
    message={message}
    actionLabel="Try again"
    onAction={onRetry}
  />
);

const styles = StyleSheet.create({
  card: {
    alignItems: 'center',
    gap: spacing.sm,
    padding: spacing.section,
    borderRadius: radius.card,
    backgroundColor: colors.surface,
    boxShadow: shadow.sm,
  },
  text: { textAlign: 'center' },
  button: {
    minHeight: MIN_TOUCH,
    justifyContent: 'center',
    paddingHorizontal: spacing.section,
    marginTop: spacing.sm,
    borderRadius: radius.full,
    backgroundColor: colors.ink,
  },
});
