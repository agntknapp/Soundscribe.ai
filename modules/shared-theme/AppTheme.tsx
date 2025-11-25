'use client';
import * as React from 'react';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import type { ThemeOptions } from '@mui/material/styles';
import { inputsCustomizations } from './customizations/inputs';
import { dataDisplayCustomizations } from './customizations/dataDisplay';
import { feedbackCustomizations } from './customizations/feedback';
import { navigationCustomizations } from './customizations/navigation';
import { surfacesCustomizations } from './customizations/surfaces';
import { typography, shadows, shape } from './themePrimitives';

export default function AppTheme(props: { children: React.ReactNode, disableCustomTheme?: boolean, themeComponents?: ThemeOptions['components'] }) {
  const { children, disableCustomTheme, themeComponents } = props;

  const theme = React.useMemo(() => {
    return disableCustomTheme
      ? {}
      : createTheme({
          palette: {
            mode: 'dark',
            background: {
              default: '#09090b', // Clean Dark
              paper: '#18181b',   // Slightly Lighter
            },
            primary: {
              main: '#3b82f6', // Standard Pro Blue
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
