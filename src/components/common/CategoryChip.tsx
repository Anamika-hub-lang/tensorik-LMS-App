import { Pressable, StyleSheet, Text, ViewStyle } from 'react-native';
import { radius, spacing } from '../../theme';
import { useThemedStyles } from '../../hooks/useThemedStyles';

interface CategoryChipProps {
  label: string;
  isActive?: boolean;
  onPress?: () => void;
  style?: ViewStyle;
}

export function CategoryChip({ label, isActive = false, onPress, style }: CategoryChipProps) {
  const styles = useThemedStyles(createStyles);

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.chip,
        isActive ? styles.active : styles.inactive,
        pressed && styles.pressed,
        style,
      ]}
    >
      <Text style={[styles.text, isActive && styles.activeText]}>{label}</Text>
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
    chip: {
      paddingHorizontal: spacing.base,
      paddingVertical: spacing.sm,
      borderRadius: radius.full,
      marginRight: spacing.sm,
    },
    active: {
      backgroundColor: colors.primary,
    },
    inactive: {
      backgroundColor: colors.chipInactive,
      borderWidth: 1,
      borderColor: colors.borderLight,
    },
    pressed: {
      opacity: 0.85,
    },
    text: {
      ...typography.bodySmall,
      color: colors.textSecondary,
      fontWeight: '500',
    },
    activeText: {
      color: colors.textWhite,
    },
  });
