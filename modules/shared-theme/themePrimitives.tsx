import { ThemeOptions } from '@mui/material/styles';

// Color palettes for customizations - Sitemark Brand
export const brand = {
  50: '#E3F2FD',
  100: '#BBDEFB',
  200: '#90CAF9',
  300: '#64B5F6',
  400: '#3399FF',
  500: '#0959AA', // Sitemark Blue
  600: '#0850A0',
  700: '#064591',
  800: '#053B82',
  900: '#02294F',
};

export const gray = {
  50: '#FBFCFE',
  100: '#EAF0F5',
  200: '#D6E2EB',
  300: '#BFCCD9',
  400: '#94A6B8',
  500: '#5B6B7C',
  600: '#4C5967',
  700: '#364049',
  800: '#131B20',
  900: '#090E10',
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
        main: '#0959AA', // Sitemark Blue
        light: '#3399FF',
        dark: '#02294F',
      },
      secondary: {
        main: '#FB7638', // Sitemark Orange accent
      },
      background: {
        default: '#FFFFFF', // Slightly off-white
        paper: '#F3F6F9',
      },
      text: {
        primary: '#1A2027',
        secondary: '#3E5060',
      },
    },
  },
  dark: {
    palette: {
      primary: {
        main: '#0959AA', // Sitemark Blue
        light: '#3399FF',
        dark: '#02294F',
      },
      secondary: {
        main: '#FB7638', // Sitemark Orange accent
      },
      background: {
        default: '#03111C', // Deep Navy Blue
        paper: '#091E2F',
      },
      text: {
        primary: '#E0E3E7',
        secondary: '#B2BAC2',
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
