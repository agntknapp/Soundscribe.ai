'use client';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import { CssBaseline } from '@mui/material';
import * as React from 'react';

// "Zinc" Palette for Productivity
const theme = createTheme({
  palette: {
    mode: 'dark',
    background: { default: '#09090b', paper: '#18181b' },
    primary: { main: '#3b82f6', contrastText: '#fff' },
    text: { primary: '#f4f4f5', secondary: '#a1a1aa' },
    divider: '#27272a',
  },
  shape: { borderRadius: 12 },
  components: {
    MuiCssBaseline: { styleOverrides: { body: { backgroundColor: '#09090b' } } },
    MuiPaper: { styleOverrides: { root: { backgroundImage: 'none', border: '1px solid #27272a' } } },
    MuiButton: { styleOverrides: { root: { textTransform: 'none', fontWeight: 600 } } },
  },
});

export default function WorkspaceTheme({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      {children}
    </ThemeProvider>
  );
}
