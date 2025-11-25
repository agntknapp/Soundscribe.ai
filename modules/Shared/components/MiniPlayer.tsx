'use client';

import * as React from 'react';
import Box from '@mui/material/Box';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import PauseIcon from '@mui/icons-material/Pause';
import ExpandLessIcon from '@mui/icons-material/ExpandLess';
import { useMediaQuery, useTheme } from '@mui/material';

interface MiniPlayerProps {
  isPlaying?: boolean;
  fileName?: string;
  onPlayPause?: () => void;
  onExpand?: () => void;
}

export default function MiniPlayer({
  isPlaying = false,
  fileName = 'Select a file...',
  onPlayPause,
  onExpand,
}: MiniPlayerProps) {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  return (
    <Box
      sx={{
        position: 'fixed',
        bottom: 20,
        left: '50%',
        transform: 'translateX(-50%)',
        width: isMobile ? '92%' : 400,
        maxWidth: 'calc(100vw - 40px)',
        zIndex: 1200,
      }}
    >
      {/* Floating Pill - Heavy Glass */}
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          gap: 2,
          px: 2,
          py: 1.5,
          // Glass Pill Shape
          borderRadius: '100px',
          backgroundColor: 'rgba(9, 9, 11, 0.7)',
          backdropFilter: 'blur(24px)',
          border: '1px solid rgba(255, 255, 255, 0.15)',
          boxShadow: '0 8px 32px rgba(0, 0, 0, 0.5)',
          // Smooth transitions
          transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
          '&:hover': {
            backgroundColor: 'rgba(9, 9, 11, 0.8)',
            borderColor: 'rgba(255, 255, 255, 0.2)',
            boxShadow: '0 12px 48px rgba(0, 0, 0, 0.6)',
          },
        }}
      >
        {/* Left: Play/Pause Glass Icon */}
        <IconButton
          onClick={onPlayPause}
          sx={{
            width: 40,
            height: 40,
            backgroundColor: 'rgba(255, 255, 255, 0.1)',
            backdropFilter: 'blur(8px)',
            border: '1px solid rgba(255, 255, 255, 0.2)',
            color: '#FAFAFA',
            '&:hover': {
              backgroundColor: 'rgba(255, 255, 255, 0.15)',
              borderColor: 'rgba(255, 255, 255, 0.3)',
            },
          }}
        >
          {isPlaying ? <PauseIcon fontSize="small" /> : <PlayArrowIcon fontSize="small" />}
        </IconButton>

        {/* Center: File Name */}
        <Box sx={{ flexGrow: 1, minWidth: 0 }}>
          <Typography
            variant="body2"
            sx={{
              color: '#FAFAFA',
              fontWeight: 500,
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
            }}
          >
            {fileName}
          </Typography>
        </Box>

        {/* Right: Expand Chevron */}
        <IconButton
          onClick={onExpand}
          sx={{
            width: 36,
            height: 36,
            color: 'rgba(255, 255, 255, 0.7)',
            '&:hover': {
              color: '#FAFAFA',
              backgroundColor: 'rgba(255, 255, 255, 0.05)',
            },
          }}
        >
          <ExpandLessIcon fontSize="small" />
        </IconButton>
      </Box>
    </Box>
  );
}
