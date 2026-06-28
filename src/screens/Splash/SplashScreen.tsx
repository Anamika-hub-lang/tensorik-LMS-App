import { useEffect, useRef } from 'react';
import { Animated, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { radius, spacing } from '../../theme';
import { useTheme } from '../../theme/ThemeContext';
import { useThemedStyles } from '../../hooks/useThemedStyles';
import { RootStackParamList } from '../../types';

type Props = NativeStackScreenProps<RootStackParamList, 'Splash'>;

export function SplashScreen({ navigation }: Props) {
  const { colors } = useTheme();
  const styles = useThemedStyles(createStyles);
  const progress = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(progress, {
      toValue: 80,
      duration: 2500,
      useNativeDriver: false,
    }).start();

    const timer = setTimeout(() => {
      navigation.replace('Auth');
    }, 3000);

    return () => clearTimeout(timer);
  }, [navigation, progress]);

  const width = progress.interpolate({
    inputRange: [0, 100],
    outputRange: ['0%', '100%'],
  });

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.starField}>
        {Array.from({ length: 30 }).map((_, i) => (
          <View
            key={i}
            style={[
              styles.star,
              {
                top: `${Math.random() * 100}%` as `${number}%`,
                left: `${Math.random() * 100}%` as `${number}%`,
                opacity: 0.2 + Math.random() * 0.4,
              },
            ]}
          />
        ))}
      </View>

      <View style={styles.content}>
        <View style={styles.iconContainer}>
          <MaterialCommunityIcons name="school" size={48} color={colors.accent} />
        </View>
        <Text style={styles.appName}>Lumina Learning</Text>
        <Text style={styles.tagline}>Empower your future</Text>

        <View style={styles.progressContainer}>
          <View style={styles.progressTrack}>
            <Animated.View style={[styles.progressFill, { width }]} />
          </View>
        </View>
      </View>

      <View style={styles.footer}>
        <View style={styles.statusRow}>
          <View style={styles.statusDot} />
          <Text style={styles.statusText}>SECURE ACADEMIC GATEWAY</Text>
        </View>
        <Text style={styles.version}>Version 4.2.0-Alpha</Text>
      </View>
    </SafeAreaView>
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
      flex: 1,
      backgroundColor: colors.background,
    },
    starField: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
    },
    star: {
      position: 'absolute',
      width: 2,
      height: 2,
      borderRadius: 1,
      backgroundColor: colors.primaryLight,
    },
    content: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      paddingHorizontal: spacing.xxl,
    },
    iconContainer: {
      width: 88,
      height: 88,
      borderRadius: radius.xxl,
      backgroundColor: colors.iconBg,
      borderWidth: 1,
      borderColor: colors.borderLight,
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: spacing.xl,
    },
    appName: {
      ...typography.h1,
      fontSize: 28,
      color: colors.textPrimary,
      marginBottom: spacing.sm,
    },
    tagline: {
      ...typography.body,
      color: colors.textPrimary,
      opacity: 0.7,
      marginBottom: spacing.xxxl,
    },
    progressContainer: {
      width: '60%',
    },
    progressTrack: {
      height: 5,
      backgroundColor: colors.progressTrack,
      borderRadius: radius.full,
      overflow: 'hidden',
    },
    progressFill: {
      height: '100%',
      backgroundColor: colors.progressFill,
      borderRadius: radius.full,
    },
    footer: {
      alignItems: 'center',
      paddingBottom: spacing.xxxl,
    },
    statusRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.sm,
      marginBottom: spacing.xs,
    },
    statusDot: {
      width: 6,
      height: 6,
      borderRadius: 3,
      backgroundColor: colors.primaryLight,
    },
    statusText: {
      ...typography.caption,
      color: colors.textMuted,
      letterSpacing: 1.5,
    },
    version: {
      ...typography.caption,
      fontSize: 10,
      color: colors.textMuted,
    },
  });
