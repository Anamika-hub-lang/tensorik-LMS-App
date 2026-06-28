import { StyleSheet, Text, View, ViewStyle } from 'react-native';
import { radius, spacing } from '../../theme';
import { useThemedStyles } from '../../hooks/useThemedStyles';

interface BadgeProps {
  label: string;
  variant?: 'blue' | 'grey' | 'level';
  style?: ViewStyle;
}

export function Badge({ label, variant = 'blue', style }: BadgeProps) {
  const styles = useThemedStyles(createStyles);

  return (
    <View
      style={[
        styles.badge,
        variant === 'blue' && styles.blue,
        variant === 'grey' && styles.grey,
        variant === 'level' && styles.level,
        style,
      ]}
    >
      <Text
        style={[
          styles.text,
          variant === 'level' && styles.levelText,
        ]}
      >
        {label}
      </Text>
    </View>
  );
}

const createStyles = ({
  colors,
  typography,
}: {
  colors: import('../../theme/palettes').ColorPalette;
  typography: import('../../theme/typography').Typography;
}) =>
  StyleSheet.create({
    badge: {
      paddingHorizontal: spacing.sm,
      paddingVertical: spacing.xs,
      borderRadius: radius.sm,
    },
    blue: {
      backgroundColor: colors.badgeBlue,
    },
    grey: {
      backgroundColor: colors.badgeGrey,
    },
    level: {
      backgroundColor: colors.overlay,
      borderRadius: radius.full,
      paddingHorizontal: spacing.md,
      paddingVertical: spacing.xs,
    },
    text: {
      ...typography.caption,
      color: colors.textWhite,
      fontWeight: '600',
      fontSize: 10,
    },
    levelText: {
      fontSize: 11,
      fontWeight: '600',
    },
  });
