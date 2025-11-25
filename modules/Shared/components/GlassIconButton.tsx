'use client';
import { IconButton, IconButtonProps, styled } from '@mui/material';

// 1. The Visuals (Glass + Motion)
const GlassStyled = styled(IconButton)(({ theme }) => ({
  backgroundColor: theme.palette.mode === 'dark'
    ? 'rgba(255, 255, 255, 0.05)'
    : 'rgba(255, 255, 255, 0.4)',
  backdropFilter: 'blur(16px)',
  WebkitBackdropFilter: 'blur(16px)',
  border: '1px solid',
  borderColor: theme.palette.mode === 'dark'
    ? 'rgba(255, 255, 255, 0.1)'
    : 'rgba(255, 255, 255, 0.3)',
  color: theme.palette.text.primary,
  transition: 'all 0.1s ease-out',

  // The "Squish" (Physical Feel)
  '&:active': {
    transform: 'scale(0.92)',
    backgroundColor: theme.palette.mode === 'dark'
      ? 'rgba(255, 255, 255, 0.1)'
      : 'rgba(255, 255, 255, 0.6)',
  },
}));

// 2. The Logic (Haptics)
export const GlassIconButton = (props: IconButtonProps) => {
  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    // The "Tick" - Subtle 10ms feedback
    if (typeof navigator !== 'undefined' && navigator.vibrate) {
      navigator.vibrate(10);
    }
    if (props.onClick) props.onClick(e);
  };

  return <GlassStyled {...props} onClick={handleClick} />;
};
