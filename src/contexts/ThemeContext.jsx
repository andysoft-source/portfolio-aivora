import { createContext, useContext, useState, useEffect, useCallback } from 'react';

const ThemeContext = createContext();

const LEGACY_THEME_MAP = {
  default: 'dark',
  neon: 'dark',
  minimal: 'light',
  corporate: 'light',
};

export const THEMES = {
  dark: {
    name: 'Dark',
    icon: 'moon',
    description: 'Ink canvas, soft teal accent',
    primary: 'from-teal-400 to-emerald-500',
    secondary: 'from-teal-500 to-cyan-600',
    accent: 'teal-400',
    background: 'zinc-950',
    surface: 'zinc-900',
    text: 'zinc-300',
    textBright: 'zinc-50',
    border: 'zinc-800',
    glow: 'teal-500/15',
    shadow: 'rgba(45, 212, 191, 0.18)',
  },
  light: {
    name: 'Light',
    icon: 'sun',
    description: 'Clean white, deep teal accent',
    primary: 'from-teal-700 to-emerald-800',
    secondary: 'from-teal-600 to-cyan-700',
    accent: 'teal-700',
    background: 'white',
    surface: 'zinc-50',
    text: 'zinc-600',
    textBright: 'zinc-900',
    border: 'zinc-200',
    glow: 'teal-600/10',
    shadow: 'rgba(15, 118, 110, 0.12)',
  },
};

export function ThemeProvider({ children }) {
  const [currentTheme, setCurrentTheme] = useState('dark');
  const [isTransitioning, setIsTransitioning] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem('portfolio-theme');
    if (!savedTheme) return;

    const resolved = THEMES[savedTheme]
      ? savedTheme
      : LEGACY_THEME_MAP[savedTheme];

    if (resolved && THEMES[resolved]) {
      setCurrentTheme(resolved);
      if (resolved !== savedTheme) {
        localStorage.setItem('portfolio-theme', resolved);
      }
    }
  }, []);

  useEffect(() => {
    const theme = THEMES[currentTheme];
    const root = document.documentElement;

    Object.entries(theme).forEach(([key, value]) => {
      if (key !== 'name' && key !== 'icon' && key !== 'description') {
        root.style.setProperty(`--theme-${key}`, value);
      }
    });

    document.body.className = `theme-${currentTheme}`;
    root.style.colorScheme = currentTheme === 'light' ? 'light' : 'dark';
  }, [currentTheme]);

  const switchTheme = useCallback((themeName) => {
    if (themeName === currentTheme || !THEMES[themeName]) return;

    setIsTransitioning(true);

    setTimeout(() => {
      setCurrentTheme(themeName);
      localStorage.setItem('portfolio-theme', themeName);

      setTimeout(() => {
        setIsTransitioning(false);
      }, 300);
    }, 150);
  }, [currentTheme]);

  const toggleTheme = useCallback(() => {
    switchTheme(currentTheme === 'light' ? 'dark' : 'light');
  }, [currentTheme, switchTheme]);

  const getThemeClasses = (element = 'background') => {
    const theme = THEMES[currentTheme];

    const classMap = {
      background: `bg-${theme.background}`,
      surface: `bg-${theme.surface}`,
      text: `text-${theme.text}`,
      textBright: `text-${theme.textBright}`,
      border: `border-${theme.border}`,
      primary: `bg-gradient-to-r ${theme.primary}`,
      secondary: `bg-gradient-to-r ${theme.secondary}`,
      accent: `text-${theme.accent}`,
      glow: `shadow-${theme.glow}`,
    };

    return classMap[element] || '';
  };

  const value = {
    currentTheme,
    themes: THEMES,
    switchTheme,
    toggleTheme,
    isLight: currentTheme === 'light',
    isTransitioning,
    getThemeClasses,
    theme: THEMES[currentTheme],
  };

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}
