import {
  StyleSheet,
  Text,
  TextInput as RNTextInput,
  View,
  ViewStyle,
  TextInputProps,
  Pressable,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useState } from 'react';
import { radius, spacing } from '../../theme';
import { useTheme } from '../../theme/ThemeContext';
import { useThemedStyles } from '../../hooks/useThemedStyles';

interface TextInputFieldProps extends TextInputProps {
  label?: string;
  leftIcon?: keyof typeof MaterialCommunityIcons.glyphMap;
  rightAction?: {
    label?: string;
    icon?: keyof typeof MaterialCommunityIcons.glyphMap;
    onPress?: () => void;
  };
  containerStyle?: ViewStyle;
}

export function TextInputField({
  label,
  leftIcon,
  rightAction,
  containerStyle,
  secureTextEntry,
  ...props
}: TextInputFieldProps) {
  const [isSecure, setIsSecure] = useState(secureTextEntry);
  const { colors } = useTheme();
  const styles = useThemedStyles(createStyles);

  return (
    <View style={[styles.container, containerStyle]}>
      {label && (
        <View style={styles.labelRow}>
          <Text style={styles.label}>{label}</Text>
          {rightAction?.label && (
            <Pressable onPress={rightAction.onPress}>
              <Text style={styles.link}>{rightAction.label}</Text>
            </Pressable>
          )}
        </View>
      )}
      <View style={styles.inputWrapper}>
        {leftIcon && (
          <MaterialCommunityIcons
            name={leftIcon}
            size={20}
            color={colors.textMuted}
            style={styles.leftIcon}
          />
        )}
        <RNTextInput
          style={styles.input}
          placeholderTextColor={colors.textMuted}
          secureTextEntry={isSecure}
          {...props}
        />
        {secureTextEntry && (
          <Pressable onPress={() => setIsSecure(!isSecure)} style={styles.rightIcon}>
            <MaterialCommunityIcons
              name={isSecure ? 'eye-outline' : 'eye-off-outline'}
              size={20}
              color={colors.textMuted}
            />
          </Pressable>
        )}
        {rightAction?.icon && !secureTextEntry && (
          <Pressable onPress={rightAction.onPress} style={styles.rightIcon}>
            <MaterialCommunityIcons
              name={rightAction.icon}
              size={20}
              color={colors.textMuted}
            />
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
      marginBottom: spacing.base,
    },
    labelRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: spacing.sm,
    },
    label: {
      ...typography.label,
      color: colors.textSecondary,
    },
    link: {
      ...typography.bodySmall,
      color: colors.accent,
      fontWeight: '500',
    },
    inputWrapper: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: colors.inputBg,
      borderRadius: radius.md,
      borderWidth: 1,
      borderColor: colors.inputBorder,
      paddingHorizontal: spacing.base,
    },
    leftIcon: {
      marginRight: spacing.sm,
    },
    input: {
      flex: 1,
      ...typography.body,
      color: colors.textPrimary,
      paddingVertical: spacing.md,
    },
    rightIcon: {
      padding: spacing.xs,
    },
  });
