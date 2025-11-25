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

interface AppThemeProps {
  children: React.ReactNode;
  disableCustomTheme?: boolean;
  themeComponents?: ThemeOptions['components'];
}

export default function AppTheme(props: AppThemeProps) {
  const { children, disableCustomTheme, themeComponents } = props;

  // 1. Force Dark Mode state (Simpler than useColorScheme for now)
  const [mode, setMode] = React.useState<PaletteMode>('dark');

  const theme = React.useMemo(() => {
    return disableCustomTheme
      ? {}
      : createTheme({
          // 2. The "Zinc" Palette (Modern Neutral)
          palette: {
            mode,
            background: {
              default: '#09090b', // Zinc 950 (Deep Void)
              paper: '#18181b',   // Zinc 900 (Card Surface)
            },
            text: {
              primary: '#fafafa', // Zinc 50
              secondary: '#a1a1aa', // Zinc 400
            },
            primary: {
              main: '#fafafa', // White/Grey primary (Monochromatic)
              contrastText: '#000',
            },
            divider: 'rgba(255, 255, 255, 0.08)',
          },
          typography,
          shadows, // We will override elevation below
          shape,

          // 3. Global Component Overrides (The "Modernizer")
          components: {
            ...inputsCustomizations,
            ...dataDisplayCustomizations,
            ...feedbackCustomizations,
            ...navigationCustomizations,
            ...surfacesCustomizations,

            // A. Force the Spotlight Gradient
            MuiCssBaseline: {
              styleOverrides: {
                body: {
                  background: 'radial-gradient(circle at 50% 0%, #1f2128 0%, #09090b 60%, #000000 100%)',
                  backgroundAttachment: 'fixed',
                  minHeight: '100vh',
                },
              },
            },

            // B. Kill the Shadows & Roundness
            MuiPaper: {
              styleOverrides: {
                root: {
                  backgroundImage: 'none',
                  backgroundColor: 'rgba(24, 24, 27, 0.6)', // Glass base
                  backdropFilter: 'blur(12px)',
                  border: '1px solid rgba(255, 255, 255, 0.08)',
                  boxShadow: 'none', // Flat style
                  borderRadius: 16,
                },
              },
            },

            // C. Modern Buttons
            MuiButton: {
              styleOverrides: {
                root: {
                  textTransform: 'none',
                  borderRadius: 12,
                  fontWeight: 600,
                },
              },
            },

            // D. Glass App Bar
            MuiAppBar: {
              styleOverrides: {
                root: {
                  backgroundColor: 'rgba(9, 9, 11, 0.7)',
                  backdropFilter: 'blur(20px)',
                  boxShadow: 'none',
                  borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
                },
              },
            },

            ...themeComponents,
          },
        });
  }, [disableCustomTheme, themeComponents, mode]);

  if (disableCustomTheme) {
    return <React.Fragment>{children}</React.Fragment>;
  }

  return (
    <ThemeProvider theme={theme}>
      {children}
    </ThemeProvider>
  );
}
