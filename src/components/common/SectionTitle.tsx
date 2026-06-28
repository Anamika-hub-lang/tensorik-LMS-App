import { StyleSheet, Text, View, ViewStyle } from 'react-native';
import { spacing } from '../../theme';
import { useThemedStyles } from '../../hooks/useThemedStyles';

interface SectionTitleProps {
  title: string;
  actionLabel?: string;
  onActionPress?: () => void;
  style?: ViewStyle;
}

export function SectionTitle({ title, actionLabel, style }: SectionTitleProps) {
  const styles = useThemedStyles(createStyles);

  return (
    <View style={[styles.container, style]}>
      <Text style={styles.title}>{title}</Text>
      {actionLabel && <Text style={styles.action}>{actionLabel}</Text>}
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
    container: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: spacing.base,
    },
    title: {
      ...typography.h3,
      fontSize: 18,
    },
    action: {
      ...typography.bodySmall,
      color: colors.primaryLight,
      fontWeight: '500',
    },
  });
