import PropTypes from 'prop-types';
import { useMemo, useState, useContext, useCallback, createContext } from 'react';

import CssBaseline from '@mui/material/CssBaseline';
import { createTheme, ThemeProvider as MUIThemeProvider } from '@mui/material/styles';

import { palette } from '../palette';
import { shadows } from '../shadows';
import { overrides } from '../overrides';
import { typography } from '../typography';
import { customShadows } from '../custom-shadows';
import { ThemeTransitionWrapper } from './ThemeTransition';

// ----------------------------------------------------------------------

const ThemeContext = createContext();

export function useThemeContext() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useThemeContext must be used within a ThemeProvider');
  }
  return context;
}

export default function ThemeProvider({ children }) {
  const [mode, setMode] = useState(() => localStorage.getItem('themeMode') || 'light');
  const [isTransitioning, setIsTransitioning] = useState(false);

  const toggleTheme = useCallback(() => {
    setIsTransitioning(true);

    // Start the transition animation
    const newMode = mode === 'light' ? 'dark' : 'light';
    localStorage.setItem('themeMode', newMode);

    // Delay the actual theme change to allow the animation to play
    setTimeout(() => {
      setMode(newMode);
      // Keep the transition class for a bit longer to ensure smooth animation
      setTimeout(() => {
        setIsTransitioning(false);
      }, 600);
    }, 600);
  }, [mode]);

  const memoizedValue = useMemo(
    () => ({
      palette: palette(mode),
      typography,
      shadows: shadows(),
      customShadows: customShadows(),
      shape: { borderRadius: 8 },
    }),
    [mode]
  );

  const theme = createTheme(memoizedValue);

  theme.components = overrides(theme);

  const contextValue = useMemo(
    () => ({
      mode,
      toggleTheme,
    }),
    [mode, toggleTheme]
  );

  return (
    <ThemeContext.Provider value={contextValue}>
      <MUIThemeProvider theme={theme}>
        <CssBaseline />
        <ThemeTransitionWrapper className={isTransitioning ? 'theme-transitioning' : ''}>
          {isTransitioning && (
            <>
              <div className="theme-icon-container">
                <div className="theme-icon">{mode === 'light' ? '☀️' : '🌙'}</div>
              </div>
              <div className="sparkle sparkle-1" />
              <div className="sparkle sparkle-2" />
              <div className="sparkle sparkle-3" />
              <div className="sparkle sparkle-4" />
            </>
          )}
          {children}
        </ThemeTransitionWrapper>
      </MUIThemeProvider>
    </ThemeContext.Provider>
  );
}

ThemeProvider.propTypes = {
  children: PropTypes.node,
};
