import { Pressable, StyleSheet, Text, View } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useTheme } from '../../theme/ThemeContext';
import { useThemedStyles } from '../../hooks/useThemedStyles';
import { radius, spacing } from '../../theme';

interface ThemeToggleProps {
  variant?: 'row' | 'compact';
}

export function ThemeToggle({ variant = 'row' }: ThemeToggleProps) {
  const { isDark, toggleTheme, themeMode } = useTheme();
  const styles = useThemedStyles(createStyles);

  if (variant === 'compact') {
    return (
      <Pressable
        onPress={toggleTheme}
        style={({ pressed }) => [styles.compactButton, pressed && styles.pressed]}
        accessibilityRole="switch"
        accessibilityState={{ checked: isDark }}
        accessibilityLabel="Toggle dark mode"
      >
        <MaterialCommunityIcons
          name={isDark ? 'weather-night' : 'white-balance-sunny'}
          size={22}
          color={isDark ? styles.iconDark.color : styles.iconLight.color}
        />
      </Pressable>
    );
  }

  return (
    <Pressable
      onPress={toggleTheme}
      style={({ pressed }) => [styles.row, pressed && styles.pressed]}
      accessibilityRole="switch"
      accessibilityState={{ checked: isDark }}
    >
      <View style={styles.rowLeft}>
        <View style={styles.iconWrap}>
          <MaterialCommunityIcons
            name={isDark ? 'weather-night' : 'white-balance-sunny'}
            size={20}
            color={styles.iconActive.color}
          />
        </View>
        <View>
          <Text style={styles.label}>Dark Mode</Text>
          <Text style={styles.subLabel}>{isDark ? 'On' : 'Off'} · {themeMode === 'dark' ? 'Dark theme' : 'Light theme'}</Text>
        </View>
      </View>
      <View style={[styles.track, isDark && styles.trackActive]}>
        <View style={[styles.thumb, isDark && styles.thumbActive]} />
      </View>
    </Pressable>
  );
}

const createStyles = (theme: { colors: import('../../theme/palettes').ColorPalette; typography: import('../../theme/typography').Typography }) => {
  const { colors, typography } = theme;
  return StyleSheet.create({
    row: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      backgroundColor: colors.cardSettings,
      borderRadius: radius.lg,
      padding: spacing.base,
      borderWidth: 1,
      borderColor: colors.borderSubtle,
    },
    rowLeft: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.md,
      flex: 1,
    },
    iconWrap: {
      width: 40,
      height: 40,
      borderRadius: radius.md,
      backgroundColor: colors.iconBg,
      alignItems: 'center',
      justifyContent: 'center',
    },
    label: {
      ...typography.body,
      color: colors.textPrimary,
      fontWeight: '600',
    },
    subLabel: {
      ...typography.caption,
      marginTop: 2,
    },
    track: {
      width: 50,
      height: 28,
      borderRadius: radius.full,
      backgroundColor: colors.border,
      padding: 3,
      justifyContent: 'center',
    },
    trackActive: {
      backgroundColor: colors.primary,
    },
    thumb: {
      width: 22,
      height: 22,
      borderRadius: 11,
      backgroundColor: colors.textWhite,
      alignSelf: 'flex-start',
    },
    thumbActive: {
      alignSelf: 'flex-end',
    },
    compactButton: {
      width: 40,
      height: 40,
      borderRadius: radius.full,
      backgroundColor: colors.iconBg,
      alignItems: 'center',
      justifyContent: 'center',
    },
    pressed: {
      opacity: 0.85,
    },
    iconDark: { color: colors.primaryLight },
    iconLight: { color: colors.star },
    iconActive: { color: colors.primary },
  });
};
