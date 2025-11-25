'use client';
import * as React from 'react';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import { typography, shadows, shape } from './themePrimitives';

// 1. DEFINING THE "MUI TREASURY" STANDARD TOKENS
// This matches the "Modern" preset (Zinc/Slate)
const designTokens = {
  palette: {
    mode: 'dark',
    primary: {
      main: '#3b82f6', // Bright Blue (Tailwind Blue 500)
      light: '#60a5fa',
      dark: '#2563eb',
      contrastText: '#ffffff',
    },
    background: {
      default: '#09090b', // Zinc 950 (The Deep Void)
      paper: '#18181b',   // Zinc 900 (The Card Surface)
    },
    text: {
      primary: '#f4f4f5', // Zinc 100
      secondary: '#a1a1aa', // Zinc 400
    },
    divider: '#27272a', // Zinc 800
    action: {
      hover: 'rgba(255, 255, 255, 0.04)',
      selected: 'rgba(255, 255, 255, 0.08)',
    },
  },
  shape: {
    borderRadius: 12, // The "Soft Modern" standard
  },
};

export default function AppTheme(props: { children: React.ReactNode, disableCustomTheme?: boolean }) {
  const { children, disableCustomTheme } = props;

  const theme = React.useMemo(() => {
    return disableCustomTheme
      ? {}
      : createTheme({
          palette: designTokens.palette as any,
          shape: designTokens.shape,
          typography: {
            ...typography,
            fontFamily: '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
            button: { textTransform: 'none', fontWeight: 600 },
          },
          shadows,

          // 2. GLOBAL COMPONENT OVERRIDES
          components: {
            MuiCssBaseline: {
              styleOverrides: {
                body: {
                  backgroundColor: designTokens.palette.background.default,
                  minHeight: '100vh',
                },
              },
            },
            MuiButton: {
              styleOverrides: {
                root: {
                  borderRadius: 8,
                  boxShadow: 'none',
                  '&:hover': { boxShadow: 'none' },
                },
              },
            },
            MuiPaper: {
              styleOverrides: {
                root: {
                  backgroundImage: 'none', // Kills the weird "Tint"
                },
                rounded: {
                  border: `1px solid ${designTokens.palette.divider}`,
                },
              },
            },
            MuiCard: {
              styleOverrides: {
                root: {
                  backgroundColor: designTokens.palette.background.paper,
                  backgroundImage: 'none',
                  boxShadow: 'none',
                },
              },
            },
          },
        });
  }, [disableCustomTheme]);

  if (disableCustomTheme) return <React.Fragment>{children}</React.Fragment>;
  return <ThemeProvider theme={theme}>{children}</ThemeProvider>;
}
