import { Pressable, StyleSheet, Text, View, ViewStyle } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Avatar } from './Avatar';
import { spacing } from '../../theme';
import { useTheme } from '../../theme/ThemeContext';
import { useThemedStyles } from '../../hooks/useThemedStyles';

interface ScreenHeaderProps {
  title?: string;
  showBack?: boolean;
  showMenu?: boolean;
  showLogo?: boolean;
  showNotification?: boolean;
  showShare?: boolean;
  avatarUri?: string;
  onBackPress?: () => void;
  onMenuPress?: () => void;
  onAvatarPress?: () => void;
  onNotificationPress?: () => void;
  onSharePress?: () => void;
  style?: ViewStyle;
  variant?: 'default' | 'detail' | 'minimal';
}

export function ScreenHeader({
  title = 'Lumina Learning',
  showBack = false,
  showMenu = false,
  showLogo = false,
  showNotification = true,
  showShare = false,
  avatarUri,
  onBackPress,
  onMenuPress,
  onAvatarPress,
  onNotificationPress,
  onSharePress,
  style,
  variant = 'default',
}: ScreenHeaderProps) {
  const { colors } = useTheme();
  const styles = useThemedStyles(createStyles);

  return (
    <View style={[styles.container, style]}>
      <View style={styles.left}>
        {showBack ? (
          <Pressable onPress={onBackPress} style={styles.iconButton} hitSlop={8}>
            <MaterialCommunityIcons name="arrow-left" size={24} color={colors.textWhite} />
          </Pressable>
        ) : showMenu ? (
          <Pressable onPress={onMenuPress} style={styles.iconButton} hitSlop={8}>
            <MaterialCommunityIcons name="menu" size={26} color={colors.textWhite} />
          </Pressable>
        ) : avatarUri ? (
          <Pressable onPress={onAvatarPress} hitSlop={8}>
            <Avatar uri={avatarUri} size={36} />
          </Pressable>
        ) : showLogo ? (
          <View style={styles.logoRow}>
            <MaterialCommunityIcons name="school" size={22} color={colors.accent} />
          </View>
        ) : null}
      </View>

      <View style={styles.center}>
        {showLogo && variant === 'minimal' ? (
          <View style={styles.logoWithText}>
            <MaterialCommunityIcons name="school" size={20} color={colors.accent} />
            <Text style={styles.logoText}>{title}</Text>
          </View>
        ) : (
          <Text
            style={[styles.title, variant === 'detail' && styles.detailTitle]}
            numberOfLines={1}
          >
            {title}
          </Text>
        )}
      </View>

      <View style={styles.right}>
        {showShare && (
          <Pressable onPress={onSharePress} style={styles.iconButton} hitSlop={8}>
            <MaterialCommunityIcons name="share-variant" size={22} color={colors.textWhite} />
          </Pressable>
        )}
        {showNotification && (
          <Pressable onPress={onNotificationPress} style={styles.iconButton} hitSlop={8}>
            <MaterialCommunityIcons name="bell-outline" size={22} color={colors.textWhite} />
          </Pressable>
        )}
        {avatarUri && (showBack || showMenu) && (
          <Pressable onPress={onAvatarPress} hitSlop={8}>
            <Avatar uri={avatarUri} size={32} />
          </Pressable>
        )}
      </View>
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
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingHorizontal: spacing.lg,
      paddingVertical: spacing.md,
      minHeight: 56,
    },
    left: {
      width: 44,
      alignItems: 'flex-start',
      justifyContent: 'center',
    },
    center: {
      flex: 1,
      alignItems: 'center',
      paddingHorizontal: spacing.sm,
    },
    right: {
      minWidth: 44,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'flex-end',
      gap: spacing.xs,
    },
    title: {
      ...typography.body,
      fontWeight: '700',
      color: colors.textPrimary,
    },
    detailTitle: {
      color: colors.accentSoft,
      fontWeight: '700',
    },
    logoRow: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    logoWithText: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.sm,
    },
    logoText: {
      ...typography.body,
      fontWeight: '600',
      color: colors.textPrimary,
    },
    iconButton: {
      padding: spacing.xs,
    },
  });
