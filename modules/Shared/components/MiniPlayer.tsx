'use client';
import * as React from 'react';
import { styled, useTheme } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import SkipPreviousIcon from '@mui/icons-material/SkipPreviousRounded';
import PlayArrowIcon from '@mui/icons-material/PlayArrowRounded';
import PauseIcon from '@mui/icons-material/PauseRounded';
import SkipNextIcon from '@mui/icons-material/SkipNextRounded';

// Treasury Style: Floating, Bordered, Dark
const PlayerRoot = styled(Card)(({ theme }) => ({
  display: 'flex',
  position: 'fixed',
  bottom: 24,
  left: '50%',
  transform: 'translateX(-50%)',
  width: 'calc(100% - 32px)',
  maxWidth: 400,
  zIndex: 1300,
  borderRadius: 16, // Match Theme Shape
  border: `1px solid ${theme.palette.divider}`,
  backgroundColor: theme.palette.background.paper,
  backgroundImage: 'none',
  boxShadow: '0 8px 32px rgba(0,0,0,0.4)', // Deep shadow for lift
}));

export default function MiniPlayer() {
  const [paused, setPaused] = React.useState(true);

  return (
    <PlayerRoot>
      <Box sx={{ display: 'flex', flexDirection: 'column', flex: '1 0 auto', pl: 2, py: 1 }}>
        <Typography variant="subtitle2" sx={{ fontWeight: 600, color: 'text.primary' }}>
          CEO Interview.mp3
        </Typography>
        <Typography variant="caption" sx={{ color: 'text.secondary' }}>
          04:20 • Ready to Edit
        </Typography>
      </Box>
      <Box sx={{ display: 'flex', alignItems: 'center', pr: 1 }}>
        <IconButton size="small" sx={{ color: 'text.secondary' }}>
          <SkipPreviousIcon />
        </IconButton>
        <IconButton
          onClick={() => setPaused(!paused)}
          sx={{
            color: 'primary.main',
            bgcolor: 'action.hover',
            mx: 1
          }}
        >
          {paused ? <PlayArrowIcon fontSize="medium" /> : <PauseIcon fontSize="medium" />}
        </IconButton>
        <IconButton size="small" sx={{ color: 'text.secondary' }}>
          <SkipNextIcon />
        </IconButton>
      </Box>
    </PlayerRoot>
  );
}
