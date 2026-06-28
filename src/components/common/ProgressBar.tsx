import { StyleSheet, View, ViewStyle } from 'react-native';
import { radius } from '../../theme';
import { useTheme } from '../../theme/ThemeContext';
import { useThemedStyles } from '../../hooks/useThemedStyles';

interface ProgressBarProps {
  progress: number;
  height?: number;
  style?: ViewStyle;
  fillColor?: string;
  trackColor?: string;
}

export function ProgressBar({
  progress,
  height = 6,
  style,
  fillColor,
  trackColor,
}: ProgressBarProps) {
  const { colors } = useTheme();
  const styles = useThemedStyles(createStyles);
  const resolvedFillColor = fillColor ?? colors.progressFill;
  const resolvedTrackColor = trackColor ?? colors.progressTrack;
  const clampedProgress = Math.min(Math.max(progress, 0), 100);

  return (
    <View style={[styles.track, { height, backgroundColor: resolvedTrackColor, borderRadius: height / 2 }, style]}>
      <View
        style={[
          styles.fill,
          {
            width: `${clampedProgress}%`,
            backgroundColor: resolvedFillColor,
            borderRadius: height / 2,
          },
        ]}
      />
    </View>
  );
}

const createStyles = (_theme: {
  colors: import('../../theme/palettes').ColorPalette;
  typography: import('../../theme/typography').Typography;
}) =>
  StyleSheet.create({
    track: {
      width: '100%',
      overflow: 'hidden',
    },
    fill: {
      height: '100%',
    },
  });
