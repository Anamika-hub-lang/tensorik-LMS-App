export type ColorPalette = {
  background: string;
  backgroundAlt: string;
  backgroundDeep: string;
  card: string;
  cardAlt: string;
  cardDark: string;
  cardSettings: string;
  cardNotes: string;
  primary: string;
  primaryBright: string;
  primaryLight: string;
  accent: string;
  accentSoft: string;
  accentMuted: string;
  textPrimary: string;
  textWhite: string;
  textSecondary: string;
  textMuted: string;
  textGrey: string;
  textDark: string;
  border: string;
  borderLight: string;
  borderSubtle: string;
  progressTrack: string;
  progressFill: string;
  success: string;
  error: string;
  warning: string;
  warningBg: string;
  infoBg: string;
  overlay: string;
  overlayLight: string;
  iconBg: string;
  chipInactive: string;
  tabInactive: string;
  star: string;
  dotActive: string;
  dotInactive: string;
  dotCompleted: string;
  welcomeGradientStart: string;
  welcomeGradientEnd: string;
  inputBg: string;
  inputBorder: string;
  socialButtonBg: string;
  checkboxBg: string;
  badgeBlue: string;
  badgeGrey: string;
  transparent: string;
  statusBar: 'light' | 'dark';
};

export const darkPalette: ColorPalette = {
  background: '#0B1221',
  backgroundAlt: '#0A0E17',
  backgroundDeep: '#0B0E14',
  card: '#1A2130',
  cardAlt: '#161B26',
  cardDark: '#161F30',
  cardSettings: '#161E2E',
  cardNotes: '#161B22',
  primary: '#3B82F6',
  primaryBright: '#007AFF',
  primaryLight: '#5E9EFF',
  accent: '#B0C4FF',
  accentSoft: '#A5C0FF',
  accentMuted: '#94A3B8',
  textPrimary: '#E1E8F0',
  textWhite: '#FFFFFF',
  textSecondary: '#94A3B8',
  textMuted: '#4F5E7B',
  textGrey: '#A0A0A0',
  textDark: '#0B1221',
  border: '#1E293B',
  borderLight: '#2A3447',
  borderSubtle: 'rgba(148, 163, 184, 0.2)',
  progressTrack: '#1E293B',
  progressFill: '#3B82F6',
  success: '#22C55E',
  error: '#F87171',
  warning: '#FF6B6B',
  warningBg: 'rgba(255, 107, 107, 0.1)',
  infoBg: 'rgba(94, 158, 255, 0.1)',
  overlay: 'rgba(0, 0, 0, 0.5)',
  overlayLight: 'rgba(255, 255, 255, 0.15)',
  iconBg: '#1E2A3D',
  chipInactive: '#161B26',
  tabInactive: '#64748B',
  star: '#FBBF24',
  dotActive: '#3B82F6',
  dotInactive: '#475569',
  dotCompleted: '#64748B',
  welcomeGradientStart: '#2563EB',
  welcomeGradientEnd: '#1D4ED8',
  inputBg: '#0F1729',
  inputBorder: '#1E293B',
  socialButtonBg: '#0F1729',
  checkboxBg: '#1E293B',
  badgeBlue: '#3B82F6',
  badgeGrey: '#475569',
  transparent: 'transparent',
  statusBar: 'light',
};

export const lightPalette: ColorPalette = {
  background: '#F0F9FF',
  backgroundAlt: '#E0F2FE',
  backgroundDeep: '#F8FCFF',
  card: '#E0F2FE',
  cardAlt: '#BAE6FD',
  cardDark: '#C7E7FA',
  cardSettings: '#DBEAFE',
  cardNotes: '#E0F2FE',
  primary: '#0284C7',
  primaryBright: '#0369A1',
  primaryLight: '#0EA5E9',
  accent: '#38BDF8',
  accentSoft: '#7DD3FC',
  accentMuted: '#64748B',
  textPrimary: '#0C4A6E',
  textWhite: '#0C4A6E',
  textSecondary: '#0369A1',
  textMuted: '#0284C7',
  textGrey: '#475569',
  textDark: '#FFFFFF',
  border: '#7DD3FC',
  borderLight: '#BAE6FD',
  borderSubtle: 'rgba(14, 165, 233, 0.2)',
  progressTrack: '#BAE6FD',
  progressFill: '#0284C7',
  success: '#16A34A',
  error: '#DC2626',
  warning: '#EF4444',
  warningBg: 'rgba(239, 68, 68, 0.08)',
  infoBg: 'rgba(14, 165, 233, 0.15)',
  overlay: 'rgba(12, 74, 110, 0.35)',
  overlayLight: 'rgba(255, 255, 255, 0.55)',
  iconBg: '#BAE6FD',
  chipInactive: '#E0F2FE',
  tabInactive: '#64748B',
  star: '#F59E0B',
  dotActive: '#0284C7',
  dotInactive: '#94A3B8',
  dotCompleted: '#7DD3FC',
  welcomeGradientStart: '#0EA5E9',
  welcomeGradientEnd: '#0284C7',
  inputBg: '#F0F9FF',
  inputBorder: '#7DD3FC',
  socialButtonBg: '#E0F2FE',
  checkboxBg: '#BAE6FD',
  badgeBlue: '#0284C7',
  badgeGrey: '#64748B',
  transparent: 'transparent',
  statusBar: 'dark',
};

export type ThemeMode = 'dark' | 'light';

export const palettes = {
  dark: darkPalette,
  light: lightPalette,
} as const;
