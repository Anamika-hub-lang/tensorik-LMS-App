import { Image, Pressable, StyleSheet, Text, View, ViewStyle } from 'react-native';
import { ProgressBar } from '../common/ProgressBar';
import { radius, shadows, spacing } from '../../theme';
import { useThemedStyles } from '../../hooks/useThemedStyles';

interface ContinueLearningCardProps {
  label: string;
  title: string;
  subtitle: string;
  progress: number;
  image: string;
  onPress?: () => void;
  style?: ViewStyle;
}

export function ContinueLearningCard({
  label,
  title,
  subtitle,
  progress,
  image,
  onPress,
  style,
}: ContinueLearningCardProps) {
  const styles = useThemedStyles(createStyles);

  return (
    <Pressable onPress={onPress} style={({ pressed }) => [styles.card, pressed && styles.pressed, style]}>
      <Image source={{ uri: image }} style={styles.image} />
      <View style={styles.content}>
        <Text style={styles.label}>{label.toUpperCase()}</Text>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.subtitle}>{subtitle}</Text>
        <View style={styles.progressHeader}>
          <Text style={styles.progressLabel}>Progress</Text>
          <Text style={styles.progressValue}>{progress}%</Text>
        </View>
        <ProgressBar progress={progress} height={6} />
      </View>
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
    card: {
      backgroundColor: colors.card,
      borderRadius: radius.lg,
      overflow: 'hidden',
      ...shadows.card,
    },
    pressed: {
      opacity: 0.95,
    },
    image: {
      width: '100%',
      height: 140,
      resizeMode: 'cover',
    },
    content: {
      padding: spacing.base,
    },
    label: {
      ...typography.labelUpper,
      color: colors.primaryLight,
      marginBottom: spacing.xs,
    },
    title: {
      ...typography.h4,
      marginBottom: spacing.xxs,
    },
    subtitle: {
      ...typography.bodySmall,
      marginBottom: spacing.base,
    },
    progressHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginBottom: spacing.sm,
    },
    progressLabel: {
      ...typography.caption,
      color: colors.textSecondary,
    },
    progressValue: {
      ...typography.caption,
      color: colors.textSecondary,
      fontWeight: '600',
    },
  });
