import React, { createContext, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

type ThemeMode = 'light' | 'dark';

interface ThemeColors {
  background: string;
  surface: string;
  surfaceAlt: string;
  primary: string;
  primaryLight: string;
  text: string;
  textSecondary: string;
  textMuted: string;
  border: string;
  error: string;
  success: string;
  warning: string;
  info: string;
  cardBg: string;
}

interface ThemeContextData {
  mode: ThemeMode;
  colors: ThemeColors;
  toggleTheme: () => void;
}

const lightColors: ThemeColors = {
  background: '#F8F9FA',
  surface: '#FFFFFF',
  surfaceAlt: '#F0F2F5',
  primary: '#6C63FF',
  primaryLight: '#EEF0FF',
  text: '#1A1A2E',
  textSecondary: '#4A4A6A',
  textMuted: '#9090AA',
  border: '#E2E4EA',
  error: '#E53E3E',
  success: '#38A169',
  warning: '#D69E2E',
  info: '#3182CE',
  cardBg: '#FFFFFF',
};

const darkColors: ThemeColors = {
  background: '#0F0F1A',
  surface: '#1A1A2E',
  surfaceAlt: '#252540',
  primary: '#8B83FF',
  primaryLight: '#1E1B3A',
  text: '#F0F0FF',
  textSecondary: '#B0B0D0',
  textMuted: '#6060A0',
  border: '#2E2E50',
  error: '#FC8181',
  success: '#68D391',
  warning: '#F6E05E',
  info: '#63B3ED',
  cardBg: '#1A1A2E',
};

const THEME_KEY = '@taskflow:theme';

const ThemeContext = createContext<ThemeContextData>({} as ThemeContextData);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [mode, setMode] = useState<ThemeMode>('light');

  useEffect(() => {
    AsyncStorage.getItem(THEME_KEY).then((saved) => {
      if (saved === 'dark' || saved === 'light') setMode(saved);
    });
  }, []);

  const toggleTheme = async () => {
    const next: ThemeMode = mode === 'light' ? 'dark' : 'light';
    setMode(next);
    await AsyncStorage.setItem(THEME_KEY, next);
  };

  const colors = mode === 'light' ? lightColors : darkColors;

  return (
    <ThemeContext.Provider value={{ mode, colors, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme(): ThemeContextData {
  return useContext(ThemeContext);
}
