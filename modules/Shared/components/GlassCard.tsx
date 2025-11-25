'use client';
import { styled } from '@mui/material/styles';
import Card, { CardProps } from '@mui/material/Card';

const GlassRoot = styled(Card)(({ theme }) => ({
  backgroundColor: theme.palette.mode === 'dark'
    ? 'rgba(24, 24, 27, 0.4)' // High transparency for dark mode
    : 'rgba(255, 255, 255, 0.8)',
  backdropFilter: 'blur(24px)',
  WebkitBackdropFilter: 'blur(24px)', // Safari support
  border: '1px solid',
  borderColor: theme.palette.divider,
  borderRadius: 24, // Modern "Squircle"
  boxShadow: 'none', // Force flat
  overflow: 'visible', // Allows glows/popups to extend
  transition: 'transform 0.2s ease-in-out',
  '&:hover': {
    transform: 'translateY(-2px)', // Subtle lift on hover
    borderColor: 'rgba(255, 255, 255, 0.2)',
  }
}));

export default function GlassCard(props: CardProps) {
  return <GlassRoot {...props} />;
}
