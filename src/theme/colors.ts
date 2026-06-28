import { darkPalette } from './palettes';
import { createTypography } from './typography';

/** @deprecated Use useTheme() for dynamic colors */
export const colors = darkPalette;

/** @deprecated Use useTheme() for dynamic typography */
export const typography = createTypography(darkPalette);

export type ColorKey = keyof typeof darkPalette;
