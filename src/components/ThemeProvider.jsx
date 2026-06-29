import { useEffect, useMemo, useState } from 'react';
import { ThemeContext, themes } from './theme-context';

const getInitialTheme = () => {
  const savedTheme = localStorage.getItem('ramstore-theme');
  return themes.includes(savedTheme) ? savedTheme : 'fresh';
};

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(getInitialTheme);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem('ramstore-theme', theme);
  }, [theme]);

  const value = useMemo(() => ({ theme, setTheme, themes }), [theme]);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}
