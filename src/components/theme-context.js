import { createContext, useContext } from 'react';

export const themes = ['fresh', 'light', 'dark'];
export const ThemeContext = createContext(null);

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used inside ThemeProvider');
  }
  return context;
}
