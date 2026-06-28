import { TextStyle } from 'react-native';
import { ColorPalette } from './palettes';

export const fontFamily = {
  regular: undefined as string | undefined,
  medium: undefined as string | undefined,
  semiBold: undefined as string | undefined,
  bold: undefined as string | undefined,
};

export const fontSize = {
  xs: 10,
  sm: 12,
  md: 14,
  base: 16,
  lg: 18,
  xl: 20,
  xxl: 24,
  xxxl: 28,
  display: 32,
} as const;

export const lineHeight = {
  tight: 1.2,
  normal: 1.4,
  relaxed: 1.6,
} as const;

export function createTypography(colors: ColorPalette) {
  return {
    display: {
      fontSize: fontSize.display,
      fontWeight: '700',
      color: colors.textPrimary,
      letterSpacing: -0.5,
    } as TextStyle,

    h1: {
      fontSize: fontSize.xxxl,
      fontWeight: '700',
      color: colors.textWhite,
      letterSpacing: -0.3,
    } as TextStyle,

    h2: {
      fontSize: fontSize.xxl,
      fontWeight: '700',
      color: colors.textWhite,
    } as TextStyle,

    h3: {
      fontSize: fontSize.xl,
      fontWeight: '600',
      color: colors.textWhite,
    } as TextStyle,

    h4: {
      fontSize: fontSize.lg,
      fontWeight: '600',
      color: colors.textWhite,
    } as TextStyle,

    body: {
      fontSize: fontSize.base,
      fontWeight: '400',
      color: colors.textSecondary,
      lineHeight: fontSize.base * lineHeight.relaxed,
    } as TextStyle,

    bodySmall: {
      fontSize: fontSize.md,
      fontWeight: '400',
      color: colors.textSecondary,
      lineHeight: fontSize.md * lineHeight.normal,
    } as TextStyle,

    caption: {
      fontSize: fontSize.sm,
      fontWeight: '400',
      color: colors.textMuted,
    } as TextStyle,

    label: {
      fontSize: fontSize.sm,
      fontWeight: '500',
      color: colors.textSecondary,
      letterSpacing: 0.5,
    } as TextStyle,

    labelUpper: {
      fontSize: fontSize.xs,
      fontWeight: '600',
      color: colors.textMuted,
      letterSpacing: 1.2,
      textTransform: 'uppercase',
    } as TextStyle,

    button: {
      fontSize: fontSize.md,
      fontWeight: '700',
      letterSpacing: 1,
      textTransform: 'uppercase',
    } as TextStyle,

    tab: {
      fontSize: fontSize.sm,
      fontWeight: '500',
    } as TextStyle,
  } as const;
}

export type Typography = ReturnType<typeof createTypography>;
