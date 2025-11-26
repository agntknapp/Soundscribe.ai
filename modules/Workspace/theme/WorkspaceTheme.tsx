'use client';
import * as React from 'react';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import { CssBaseline } from '@mui/material';
import { orange, green, red, grey, amber } from '@mui/material/colors';
import { typography } from '@/app/theme/neutral';

/**
 * Workspace Theme — Compliance-Only Primitives
 *
 * Provides dark/light mode theming for workspace modules.
 * Imports neutral typography from root theme for consistency.
 * Customizations are limited to essential workspace-specific component styling.
 */

// Dark Theme Configuration
const darkTheme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: grey[400], // #bdbdbd (monochromatic grey)
      light: grey[300],
      dark: grey[500],
      contrastText: 'rgba(0, 0, 0, 0.87)',
    },
    secondary: {
      main: orange[500], // #ff9800
      light: orange[300],
      dark: orange[700],
      contrastText: '#fff',
    },
    error: {
      main: red[500], // #f44336
      light: red[300],
      dark: red[700],
    },
    warning: {
      main: amber[500], // #ffc107
      light: amber[300],
      dark: amber[700],
    },
    success: {
      main: green[500], // #4caf50
      light: green[300],
      dark: green[700],
    },
    info: {
      main: grey[400], // #bdbdbd (monochromatic grey)
      light: grey[300],
      dark: grey[500],
    },
    background: {
      default: grey[900], // #212121
      paper: grey[800], // #424242
    },
    text: {
      primary: grey[50], // #fafafa
      secondary: grey[400], // #bdbdbd
    },
    divider: grey[700], // #616161
    action: {
      hover: 'rgba(189, 189, 189, 0.08)',
      selected: 'rgba(189, 189, 189, 0.16)',
      focus: 'rgba(189, 189, 189, 0.05)',
      active: grey[400],
      disabled: 'rgba(255, 255, 255, 0.38)',
    },
  },

  typography,

  shape: {
    borderRadius: 12,
  },

  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          backgroundColor: grey[900],
          minHeight: '100vh',
        },
        html: {
          scrollBehavior: 'smooth',
        },
      },
    },

    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: 'none',
          fontWeight: 600,
          transition: 'all 0.2s ease-in-out',
          borderRadius: 12,
        },
        contained: {
          boxShadow: 'none',
          '&:hover': {
            boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
          },
        },
      },
    },

    MuiCard: {
      styleOverrides: {
        root: {
          backgroundImage: 'none',
          border: `1px solid ${grey[700]}`,
          boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
        },
      },
    },

    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: 'none',
          border: `1px solid ${grey[700]}`,
        },
      },
    },

    MuiTextField: {
      defaultProps: {
        variant: 'outlined',
      },
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            borderRadius: 12,
            backgroundColor: 'transparent',
            transition: 'all 0.2s ease-in-out',
            '&:hover fieldset': {
              borderColor: grey[600],
            },
            '&.Mui-focused fieldset': {
              borderColor: grey[400],
            },
          },
        },
      },
    },

    MuiChip: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          fontWeight: 600,
        },
        outlined: {
          borderColor: grey[700],
        },
      },
    },

    MuiDivider: {
      styleOverrides: {
        root: {
          borderColor: grey[700],
        },
      },
    },

    MuiIconButton: {
      styleOverrides: {
        root: {
          transition: 'all 0.2s ease-in-out',
          '&:hover': {
            backgroundColor: 'rgba(189, 189, 189, 0.08)',
          },
        },
      },
    },

    MuiListItemButton: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          transition: 'all 0.2s ease-in-out',
          '&:hover': {
            backgroundColor: 'rgba(189, 189, 189, 0.08)',
          },
          '&.Mui-selected': {
            backgroundColor: 'rgba(189, 189, 189, 0.12)',
            '&:hover': {
              backgroundColor: 'rgba(189, 189, 189, 0.16)',
            },
          },
        },
      },
    },

    MuiDrawer: {
      styleOverrides: {
        paper: {
          backgroundImage: 'none',
          backgroundColor: grey[800],
          borderRight: `1px solid ${grey[700]}`,
        },
      },
    },

    MuiSwitch: {
      styleOverrides: {
        root: {
          width: 48,
          height: 28,
          padding: '4px',
          '& .MuiButtonBase-root': {
            position: 'absolute',
            padding: 0,
            transition: 'left 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms',
          },
        },
      },
    },
  },
});

// Light Theme Configuration
const lightTheme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: grey[600], // #757575 (monochromatic grey, darker for light mode)
      light: grey[400],
      dark: grey[800],
      contrastText: '#fff',
    },
    secondary: {
      main: orange[500], // #ff9800
      light: orange[300],
      dark: orange[700],
      contrastText: '#fff',
    },
    error: {
      main: red[500], // #f44336
      light: red[300],
      dark: red[700],
    },
    warning: {
      main: amber[500], // #ffc107
      light: amber[300],
      dark: amber[700],
    },
    success: {
      main: green[500], // #4caf50
      light: green[300],
      dark: green[700],
    },
    info: {
      main: grey[600], // #757575 (monochromatic grey)
      light: grey[400],
      dark: grey[800],
    },
    background: {
      default: grey[50], // #fafafa
      paper: '#fff',
    },
    text: {
      primary: grey[900], // #212121
      secondary: grey[600], // #757575
    },
    divider: grey[200], // #eeeeee
    action: {
      hover: 'rgba(117, 117, 117, 0.08)',
      selected: 'rgba(117, 117, 117, 0.16)',
      focus: 'rgba(117, 117, 117, 0.05)',
      active: grey[600],
      disabled: 'rgba(0, 0, 0, 0.38)',
    },
  },

  typography,

  shape: {
    borderRadius: 12,
  },

  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          backgroundColor: grey[50],
          minHeight: '100vh',
        },
        html: {
          scrollBehavior: 'smooth',
        },
      },
    },

    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: 'none',
          fontWeight: 600,
          transition: 'all 0.2s ease-in-out',
          borderRadius: 12,
        },
        contained: {
          boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
          '&:hover': {
            boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
          },
        },
      },
    },

    MuiCard: {
      styleOverrides: {
        root: {
          backgroundImage: 'none',
          border: `1px solid ${grey[200]}`,
          boxShadow: '0 2px 8px rgba(0, 0, 0, 0.08)',
        },
      },
    },

    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: 'none',
          border: `1px solid ${grey[200]}`,
        },
      },
    },

    MuiTextField: {
      defaultProps: {
        variant: 'outlined',
      },
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            borderRadius: 12,
            backgroundColor: '#fff',
            transition: 'all 0.2s ease-in-out',
            '&:hover fieldset': {
              borderColor: grey[300],
            },
            '&.Mui-focused fieldset': {
              borderColor: grey[600],
            },
          },
        },
      },
    },

    MuiChip: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          fontWeight: 600,
        },
        outlined: {
          borderColor: grey[300],
        },
      },
    },

    MuiDivider: {
      styleOverrides: {
        root: {
          borderColor: grey[200],
        },
      },
    },

    MuiIconButton: {
      styleOverrides: {
        root: {
          transition: 'all 0.2s ease-in-out',
          '&:hover': {
            backgroundColor: 'rgba(117, 117, 117, 0.08)',
          },
        },
      },
    },

    MuiListItemButton: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          transition: 'all 0.2s ease-in-out',
          '&:hover': {
            backgroundColor: 'rgba(117, 117, 117, 0.08)',
          },
          '&.Mui-selected': {
            backgroundColor: 'rgba(117, 117, 117, 0.12)',
            '&:hover': {
              backgroundColor: 'rgba(117, 117, 117, 0.16)',
            },
          },
        },
      },
    },

    MuiDrawer: {
      styleOverrides: {
        paper: {
          backgroundImage: 'none',
          backgroundColor: '#fff',
          borderRight: `1px solid ${grey[200]}`,
        },
      },
    },

    MuiSwitch: {
      styleOverrides: {
        root: {
          width: 48,
          height: 28,
          padding: '4px',
          '& .MuiButtonBase-root': {
            position: 'absolute',
            padding: 0,
            transition: 'left 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms',
          },
        },
      },
    },
  },
});

interface WorkspaceThemeProps {
  children: React.ReactNode;
  mode?: 'light' | 'dark';
}

export default function WorkspaceTheme({ children, mode = 'dark' }: WorkspaceThemeProps) {
  const theme = mode === 'light' ? lightTheme : darkTheme;

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      {children}
    </ThemeProvider>
  );
}
