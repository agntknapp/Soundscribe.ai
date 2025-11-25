'use client';

import * as React from 'react';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import type { ThemeOptions, PaletteMode } from '@mui/material/styles';
import { inputsCustomizations } from './customizations/inputs';
import { dataDisplayCustomizations } from './customizations/dataDisplay';
import { feedbackCustomizations } from './customizations/feedback';
import { navigationCustomizations } from './customizations/navigation';
import { surfacesCustomizations } from './customizations/surfaces';
import { typography, shadows, shape } from './themePrimitives';
import { ThemeContext } from './ThemeContext';

// --- START: CUSTOM THEME STATE LOGIC ---
interface AppThemeProps {
  children: React.ReactNode;
  disableCustomTheme?: boolean;
  themeComponents?: ThemeOptions['components'];
}

// NOTE: This uses the Sitemark template's specific color configuration
const getThemeComponents = (mode: PaletteMode) => {
  const isDark = mode === 'dark';
  const glassColor = isDark ? 'rgba(9, 9, 11, 0.7)' : 'rgba(255, 255, 255, 0.8)';
  const backdropStyle = { backdropFilter: 'blur(20px)', WebkitBackdropFilter: 'blur(20px)' };

  return {
    // 1. GLOBAL BASE STYLES (To ensure gradient shows)
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          // The "Breathing Void" Gradient
          background: 'radial-gradient(circle at 50% -20%, #172033 0%, #09090b 45%, #000000 100%)',
          backgroundAttachment: 'fixed',
          minHeight: '100vh',
        },
      },
    },

    // 2. GLASS EFFECT FOR PRIMARY SURFACES
    MuiDrawer: {
      styleOverrides: {
        paper: {
          ...backdropStyle,
          backgroundColor: isDark ? 'rgba(24, 24, 27, 0.8)' : 'rgba(255, 255, 255, 0.9)',
          borderRight: isDark ? '1px solid rgba(255, 255, 255, 0.08)' : 'none',
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          ...backdropStyle,
          backgroundColor: glassColor, // Use semi-transparent color for glass effect
          boxShadow: 'none',
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          // Ensure Cards and standard paper components allow background to show through
          backgroundColor: isDark ? 'rgba(24, 24, 27, 0.7)' : 'rgba(255, 255, 255, 0.85)',
          ...backdropStyle,
        },
      },
    },

    // 3. APPLY STANDARD CUSTOMIZATIONS
    ...inputsCustomizations,
    ...dataDisplayCustomizations,
    ...feedbackCustomizations,
    ...navigationCustomizations,
    ...surfacesCustomizations,
  };
};

export default function AppTheme(props: AppThemeProps) {
  const { children, disableCustomTheme, themeComponents } = props;

  // Use local state to manage the theme mode
  const [mode, setMode] = React.useState<PaletteMode>('dark'); // Start in Dark Mode

  const LPcomponents = React.useMemo(() => getThemeComponents(mode), [mode]);

  const theme = React.useMemo(() => {
    return disableCustomTheme
      ? {}
      : createTheme({
          typography,
          shadows,
          shape,
          // Use the mode state to switch colors dynamically
          palette: {
            mode,
            // Add your Sitemark/Neutral color overrides here
            primary: { main: '#3b82f6' }, // Example Pro Blue
          },
          components: {
            ...LPcomponents, // Inject the glass/color customizations
            ...themeComponents,
          },
        });
  }, [disableCustomTheme, themeComponents, mode, LPcomponents]);

  if (disableCustomTheme) {
    return <React.Fragment>{children}</React.Fragment>;
  }

  // Create a context wrapper to expose the toggle function
  const toggleColorMode = React.useCallback(() => {
    setMode((prevMode) => (prevMode === 'light' ? 'dark' : 'light'));
  }, []);

  const contextValue = React.useMemo(
    () => ({ mode, toggleColorMode }),
    [mode, toggleColorMode]
  );

  return (
    <ThemeContext.Provider value={contextValue}>
      <ThemeProvider theme={theme} disableTransitionOnChange>
        {children}
      </ThemeProvider>
    </ThemeContext.Provider>
  );
}
