import { Pressable, StyleSheet, Text, View, ViewStyle } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { spacing } from '../../theme';
import { useTheme } from '../../theme/ThemeContext';
import { useThemedStyles } from '../../hooks/useThemedStyles';

interface LessonItemProps {
  title: string;
  duration: string;
  isCompleted?: boolean;
  onPress?: () => void;
  style?: ViewStyle;
}

export function LessonItem({
  title,
  duration,
  isCompleted = false,
  onPress,
  style,
}: LessonItemProps) {
  const { colors } = useTheme();
  const styles = useThemedStyles(createStyles);

  return (
    <Pressable onPress={onPress} style={[styles.container, style]}>
      <MaterialCommunityIcons
        name={isCompleted ? 'check-circle' : 'circle-outline'}
        size={20}
        color={isCompleted ? colors.textWhite : colors.textMuted}
      />
      <Text style={[styles.title, isCompleted && styles.completedTitle]} numberOfLines={1}>
        {title}
      </Text>
      <Text style={styles.duration}>{duration}</Text>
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
    container: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingVertical: spacing.md,
      gap: spacing.md,
    },
    title: {
      ...typography.bodySmall,
      color: colors.textPrimary,
      flex: 1,
    },
    completedTitle: {
      color: colors.textSecondary,
    },
    duration: {
      ...typography.caption,
      color: colors.textMuted,
    },
  });
