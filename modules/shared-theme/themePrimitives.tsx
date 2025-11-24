import { ThemeOptions } from '@mui/material/styles';

export const colorSchemes: ThemeOptions['colorSchemes'] = {
  light: {
    palette: {
      primary: {
        main: '#1976d2',
      },
      secondary: {
        main: '#dc004e',
      },
      background: {
        default: '#fff',
        paper: '#f5f5f5',
      },
    },
  },
  dark: {
    palette: {
      primary: {
        main: '#90caf9',
      },
      secondary: {
        main: '#f48fb1',
      },
      background: {
        default: '#0a1929',
        paper: '#132f4c',
      },
    },
  },
};

export const typography: ThemeOptions['typography'] = {
  fontFamily: 'var(--font-roboto), -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
  h1: {
    fontSize: '3rem',
    fontWeight: 700,
    lineHeight: 1.2,
  },
  h2: {
    fontSize: '2.5rem',
    fontWeight: 600,
    lineHeight: 1.3,
  },
  h3: {
    fontSize: '2rem',
    fontWeight: 600,
    lineHeight: 1.4,
  },
  h4: {
    fontSize: '1.5rem',
    fontWeight: 600,
    lineHeight: 1.5,
  },
  h5: {
    fontSize: '1.25rem',
    fontWeight: 600,
    lineHeight: 1.5,
  },
  h6: {
    fontSize: '1rem',
    fontWeight: 600,
    lineHeight: 1.5,
  },
  button: {
    textTransform: 'none',
    fontWeight: 500,
  },
};

export const shadows: ThemeOptions['shadows'] = [
  'none',
  '0px 2px 4px rgba(0,0,0,0.05)',
  '0px 4px 8px rgba(0,0,0,0.1)',
  '0px 8px 16px rgba(0,0,0,0.1)',
  '0px 16px 32px rgba(0,0,0,0.1)',
  '0px 24px 48px rgba(0,0,0,0.1)',
  '0px 32px 64px rgba(0,0,0,0.1)',
  '0px 2px 4px rgba(0,0,0,0.05)',
  '0px 4px 8px rgba(0,0,0,0.1)',
  '0px 8px 16px rgba(0,0,0,0.1)',
  '0px 16px 32px rgba(0,0,0,0.1)',
  '0px 24px 48px rgba(0,0,0,0.1)',
  '0px 32px 64px rgba(0,0,0,0.1)',
  '0px 2px 4px rgba(0,0,0,0.05)',
  '0px 4px 8px rgba(0,0,0,0.1)',
  '0px 8px 16px rgba(0,0,0,0.1)',
  '0px 16px 32px rgba(0,0,0,0.1)',
  '0px 24px 48px rgba(0,0,0,0.1)',
  '0px 32px 64px rgba(0,0,0,0.1)',
  '0px 2px 4px rgba(0,0,0,0.05)',
  '0px 4px 8px rgba(0,0,0,0.1)',
  '0px 8px 16px rgba(0,0,0,0.1)',
  '0px 16px 32px rgba(0,0,0,0.1)',
  '0px 24px 48px rgba(0,0,0,0.1)',
  '0px 32px 64px rgba(0,0,0,0.1)',
];

export const shape: ThemeOptions['shape'] = {
  borderRadius: 8,
};
