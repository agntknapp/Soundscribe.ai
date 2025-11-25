import { ThemeOptions } from '@mui/material/styles';

// Color palettes for customizations - Neutral Professional
export const brand = {
  50: '#EFF6FF',
  100: '#DBEAFE',
  200: '#BFDBFE',
  300: '#93C5FD',
  400: '#60A5FA',
  500: '#3B82F6', // Pro Blue - desaturated for professional look
  600: '#2563EB',
  700: '#1D4ED8',
  800: '#1E40AF',
  900: '#1E3A8A',
};

export const gray = {
  50: '#FAFAFA',  // Zinc 50
  100: '#F4F4F5', // Zinc 100
  200: '#E4E4E7', // Zinc 200
  300: '#D4D4D8', // Zinc 300
  400: '#A1A1AA', // Zinc 400
  500: '#71717A', // Zinc 500
  600: '#52525B', // Zinc 600
  700: '#3F3F46', // Zinc 700
  800: '#27272A', // Zinc 800
  900: '#18181B', // Zinc 900
};

export const green = {
  50: '#F6FEF6',
  100: '#E3FBE3',
  200: '#C7F7C7',
  300: '#A1E8A1',
  400: '#51BC51',
  500: '#1F7A1F',
  600: '#136C13',
  700: '#0A470A',
  800: '#042F04',
  900: '#021D02',
};

export const orange = {
  50: '#FFF9EB',
  100: '#FFF3C1',
  200: '#FFECA1',
  300: '#FFDC48',
  400: '#F4C000',
  500: '#DEA500',
  600: '#D18E00',
  700: '#AB6800',
  800: '#8C5800',
  900: '#5A3600',
};

export const red = {
  50: '#FFF0F0',
  100: '#FFDBDB',
  200: '#FFC7C7',
  300: '#FF9999',
  400: '#FF6B6B',
  500: '#F44336',
  600: '#E53935',
  700: '#D32F2F',
  800: '#C62828',
  900: '#B71C1C',
};

export const colorSchemes: ThemeOptions['colorSchemes'] = {
  light: {
    palette: {
      primary: {
        main: '#3B82F6', // Pro Blue
        light: '#60A5FA',
        dark: '#1E40AF',
        contrastText: '#FFFFFF',
      },
      secondary: {
        main: '#71717A', // Neutral Zinc
      },
      background: {
        default: '#FFFFFF',
        paper: '#F4F4F5', // Very subtle grey for contrast
      },
      text: {
        primary: '#18181B', // Zinc 900
        secondary: '#71717A', // Zinc 500
      },
      divider: 'rgba(0, 0, 0, 0.08)',
    },
  },
  dark: {
    palette: {
      primary: {
        main: '#90CAF9', // Lighter blue that pops against dark grey
        light: '#BFDBFE',
        dark: '#60A5FA',
        contrastText: '#000000',
      },
      secondary: {
        main: '#A1A1AA', // Muted Zinc
      },
      background: {
        default: '#121212', // Standard Material Neutral Dark
        paper: '#1E1E1E', // Slightly elevated surface (between 121212 and 27272a)
      },
      text: {
        primary: '#FAFAFA', // Off-white for readability
        secondary: '#A1A1AA', // Muted grey (Zinc 400)
      },
      divider: 'rgba(255, 255, 255, 0.12)', // Subtle borders for that Claude look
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
