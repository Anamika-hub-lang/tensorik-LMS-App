import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { ColorPalette, ThemeMode, darkPalette, lightPalette } from './palettes';
import { Typography, createTypography } from './typography';

const STORAGE_KEY = '@lumina_theme_mode';

interface ThemeContextValue {
  colors: ColorPalette;
  typography: Typography;
  themeMode: ThemeMode;
  isDark: boolean;
  toggleTheme: () => void;
  setThemeMode: (mode: ThemeMode) => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({
  children,
  fallback = null,
}: {
  children: React.ReactNode;
  fallback?: React.ReactNode;
}) {
  const [themeMode, setThemeModeState] = useState<ThemeMode>('dark');
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY)
      .then((stored) => {
        if (stored === 'light' || stored === 'dark') {
          setThemeModeState(stored);
        }
      })
      .finally(() => setIsReady(true));
  }, []);

  const setThemeMode = useCallback((mode: ThemeMode) => {
    setThemeModeState(mode);
    AsyncStorage.setItem(STORAGE_KEY, mode);
  }, []);

  const toggleTheme = useCallback(() => {
    setThemeModeState((prev) => {
      const next = prev === 'dark' ? 'light' : 'dark';
      AsyncStorage.setItem(STORAGE_KEY, next);
      return next;
    });
  }, []);

  const colors = themeMode === 'dark' ? darkPalette : lightPalette;
  const typography = useMemo(() => createTypography(colors), [colors]);

  const value = useMemo(
    () => ({
      colors,
      typography,
      themeMode,
      isDark: themeMode === 'dark',
      toggleTheme,
      setThemeMode,
    }),
    [colors, typography, themeMode, toggleTheme, setThemeMode]
  );

  if (!isReady) return <>{fallback}</>;

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider');
  }
  return context;
}
