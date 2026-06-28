import { Pressable, StyleSheet, Text, ViewStyle } from 'react-native';
import { radius, spacing } from '../../theme';
import { useThemedStyles } from '../../hooks/useThemedStyles';

interface SecondaryButtonProps {
  title: string;
  onPress: () => void;
  style?: ViewStyle;
  icon?: React.ReactNode;
}

export function SecondaryButton({ title, onPress, style, icon }: SecondaryButtonProps) {
  const styles = useThemedStyles(createStyles);

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.button, pressed && styles.pressed, style]}
    >
      {icon}
      <Text style={styles.text}>{title}</Text>
    </Pressable>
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
    button: {
      backgroundColor: colors.socialButtonBg,
      borderRadius: radius.md,
      borderWidth: 1,
      borderColor: colors.borderLight,
      paddingVertical: spacing.md,
      paddingHorizontal: spacing.base,
      alignItems: 'center',
      justifyContent: 'center',
      flexDirection: 'row',
      gap: spacing.sm,
      flex: 1,
    },
    pressed: {
      opacity: 0.8,
    },
    text: {
      ...typography.bodySmall,
      color: colors.textPrimary,
      fontWeight: '500',
    },
  });
