'use client';
import { createTheme, alpha } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    mode: 'dark',
    primary: { main: '#90caf9' },
    background: { default: '#090E10', paper: '#0b1014' },
    text: { primary: '#fff', secondary: 'rgba(255, 255, 255, 0.7)' },
  },
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
    h1: { fontSize: 'clamp(3.5rem, 10vw, 4rem)', fontWeight: 600, lineHeight: 1.2 },
    h2: { fontSize: 'clamp(2.5rem, 8vw, 3rem)', fontWeight: 600 },
  },
  components: {
    MuiButton: { styleOverrides: { root: { borderRadius: '50px', textTransform: 'none', fontWeight: 700 } } },
    MuiPaper: { styleOverrides: { root: { backgroundImage: 'none', border: '1px solid rgba(255, 255, 255, 0.08)' } } },
    MuiAppBar: { styleOverrides: { root: { backgroundColor: 'transparent', backgroundImage: 'none' } } },
  },
});
export default theme;
