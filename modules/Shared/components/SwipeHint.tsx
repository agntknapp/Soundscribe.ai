'use client';

import * as React from 'react';
import Box from '@mui/material/Box';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import { keyframes } from '@mui/system';

// Pulse animation for the chevron
const pulse = keyframes`
  0%, 100% {
    opacity: 0.3;
    transform: translateX(0px);
  }
  50% {
    opacity: 0.6;
    transform: translateX(-4px);
  }
`;

interface SwipeHintProps {
  /** Show/hide the hint */
  visible?: boolean;
  /** Vertical position (default: center) */
  top?: string;
}

export default function SwipeHint({ visible = true, top = '50%' }: SwipeHintProps) {
  if (!visible) return null;

  return (
    <Box
      sx={{
        position: 'absolute',
        right: 8,
        top,
        transform: 'translateY(-50%)',
        zIndex: 1000,
        pointerEvents: 'none', // Don't block interactions
        animation: `${pulse} 2s ease-in-out infinite`,
      }}
    >
      <ChevronRightIcon
        sx={{
          fontSize: 48,
          color: 'white',
          opacity: 0.3,
          filter: 'drop-shadow(0 0 8px white)',
        }}
      />
    </Box>
  );
}
