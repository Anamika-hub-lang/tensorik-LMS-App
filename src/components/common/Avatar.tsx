import { Image, StyleSheet, View, ViewStyle } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { radius } from '../../theme';
import { useTheme } from '../../theme/ThemeContext';
import { useThemedStyles } from '../../hooks/useThemedStyles';

interface AvatarProps {
  uri?: string;
  size?: number;
  showEdit?: boolean;
  onEditPress?: () => void;
  style?: ViewStyle;
}

export function Avatar({ uri, size = 40, showEdit = false, style }: AvatarProps) {
  const { colors } = useTheme();
  const styles = useThemedStyles(createStyles);
  const editSize = size * 0.3;

  return (
    <View style={[styles.container, { width: size, height: size }, style]}>
      {uri ? (
        <Image
          source={{ uri }}
          style={[
            styles.image,
            {
              width: size,
              height: size,
              borderRadius: size / 2,
            },
          ]}
        />
      ) : (
        <View
          style={[
            styles.placeholder,
            {
              width: size,
              height: size,
              borderRadius: size / 2,
            },
          ]}
        >
          <MaterialCommunityIcons
            name="account"
            size={size * 0.5}
            color={colors.textSecondary}
          />
        </View>
      )}
      {showEdit && (
        <View
          style={[
            styles.editBadge,
            {
              width: editSize + 8,
              height: editSize + 8,
              borderRadius: (editSize + 8) / 2,
              bottom: 0,
              right: 0,
            },
          ]}
        >
          <MaterialCommunityIcons name="pencil" size={editSize} color={colors.textWhite} />
        </View>
      )}
    </View>
  );
}

const createStyles = ({
  colors,
}: {
  colors: import('../../theme/palettes').ColorPalette;
  typography: import('../../theme/typography').Typography;
}) =>
  StyleSheet.create({
    container: {
      position: 'relative',
    },
    image: {
      borderWidth: 2,
      borderColor: colors.primaryLight,
    },
    placeholder: {
      backgroundColor: colors.iconBg,
      alignItems: 'center',
      justifyContent: 'center',
      borderWidth: 2,
      borderColor: colors.primaryLight,
    },
    editBadge: {
      position: 'absolute',
      backgroundColor: colors.primary,
      alignItems: 'center',
      justifyContent: 'center',
      borderWidth: 2,
      borderColor: colors.background,
    },
  });
