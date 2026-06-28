import { useMemo } from 'react';
import { StyleSheet } from 'react-native';
import { useTheme } from '../theme/ThemeContext';
import { ColorPalette } from '../theme/palettes';
import { Typography } from '../theme/typography';

type ThemeTokens = {
  colors: ColorPalette;
  typography: Typography;
};

export function useThemedStyles<T extends StyleSheet.NamedStyles<T>>(
  factory: (theme: ThemeTokens) => T
): T {
  const { colors, typography } = useTheme();
  return useMemo(() => StyleSheet.create(factory({ colors, typography })), [colors, typography, factory]);
}
