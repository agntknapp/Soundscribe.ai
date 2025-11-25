import { ThemeOptions } from '@mui/material/styles';

export const surfacesCustomizations: ThemeOptions['components'] = {
  MuiCard: {
    styleOverrides: {
      root: ({ theme }) => ({
        borderRadius: 24, // Rounded "shard" shape
        backgroundColor: 'rgba(24, 24, 27, 0.4)', // Very transparent glass
        backdropFilter: 'blur(12px)',
        border: '1px solid rgba(255, 255, 255, 0.08)',
        boxShadow: '0 8px 32px rgba(0, 0, 0, 0.3)',
        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
        '&:hover': {
          backgroundColor: 'rgba(24, 24, 27, 0.5)',
          borderColor: 'rgba(255, 255, 255, 0.12)',
          boxShadow: '0 12px 48px rgba(0, 0, 0, 0.4)',
          transform: 'translateY(-2px)',
        },
      }),
    },
  },
  MuiPaper: {
    styleOverrides: {
      root: ({ theme }) => ({
        borderRadius: 24, // Rounded "shard" shape
        backgroundColor: 'rgba(24, 24, 27, 0.4)', // Very transparent glass
        backdropFilter: 'blur(12px)',
        border: '1px solid rgba(255, 255, 255, 0.08)',
        boxShadow: '0 4px 24px rgba(0, 0, 0, 0.2)',
      }),
    },
  },
};
