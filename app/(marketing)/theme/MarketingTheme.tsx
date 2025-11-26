'use client';
import * as React from 'react';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import type { ThemeOptions } from '@mui/material/styles';
import { inputsCustomizations } from './customizations/inputs';
import { dataDisplayCustomizations } from './customizations/dataDisplay';
import { feedbackCustomizations } from './customizations/feedback';
import { navigationCustomizations } from './customizations/navigation';
import { surfacesCustomizations } from './customizations/surfaces';
import { brand, typography, shadows, shape } from '@/app/theme/neutral';

/**
 * Marketing Theme — Brand-Specific Customizations
 *
 * Applies professional blue branding and glassmorphism effects
 * for all marketing pages and auth screens.
 *
 * Imports neutral palette from root theme for consistency with workspace.
 * Adds domain-specific component customizations (inputs, surfaces, navigation, etc).
 */

export default function MarketingTheme(
  props: {
    children: React.ReactNode;
    disableCustomTheme?: boolean;
    themeComponents?: ThemeOptions['components'];
  }
) {
  const { children, disableCustomTheme, themeComponents } = props;

  const theme = React.useMemo(() => {
    return disableCustomTheme
      ? {}
      : createTheme({
          palette: {
            mode: 'dark',
            primary: {
              main: brand[500], // Pro Blue from neutral palette
              light: brand[400],
              dark: brand[700],
            },
            secondary: {
              main: brand[600],
            },
            background: {
              default: '#09090b', // Clean Dark
              paper: '#18181b', // Slightly Lighter
            },
            divider: '#27272a',
          },
          typography,
          shadows,
          shape,
          components: {
            ...inputsCustomizations,
            ...dataDisplayCustomizations,
            ...feedbackCustomizations,
            ...navigationCustomizations,
            ...surfacesCustomizations,
            ...themeComponents,
            // Clean Baseline
            MuiCssBaseline: {
              styleOverrides: {
                body: {
                  backgroundColor: '#09090b',
                  minHeight: '100vh',
                },
              },
            },
          },
        });
  }, [disableCustomTheme, themeComponents]);

  if (disableCustomTheme) return <React.Fragment>{children}</React.Fragment>;
  return <ThemeProvider theme={theme}>{children}</ThemeProvider>;
}
