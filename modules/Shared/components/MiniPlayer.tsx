'use client';
import * as React from 'react';
import { styled } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import PlayArrowRoundedIcon from '@mui/icons-material/PlayArrowRounded';
import PauseRoundedIcon from '@mui/icons-material/PauseRounded';
import SkipNextRoundedIcon from '@mui/icons-material/SkipNextRounded';
import SkipPreviousRoundedIcon from '@mui/icons-material/SkipPreviousRounded';
import GlassCard from './GlassCard'; // Uses our new standard component

// Styled container for the player specific layout
const PlayerContainer = styled(GlassCard)(({ theme }) => ({
  position: 'fixed',
  bottom: 24,
  left: '50%',
  transform: 'translateX(-50%)',
  width: 'calc(100% - 32px)',
  maxWidth: 400,
  height: 80,
  display: 'flex',
  alignItems: 'center',
  padding: theme.spacing(0, 2),
  borderRadius: 40, // Full Pill Shape
  zIndex: 1300,
  boxShadow: '0 8px 32px rgba(0, 0, 0, 0.4)', // Deep lift shadow
}));

const CoverArt = styled('div')(({ theme }) => ({
  width: 48,
  height: 48,
  borderRadius: 24, // Circle
  backgroundColor: theme.palette.primary.main,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  marginRight: theme.spacing(2),
  color: theme.palette.background.default, // Contrast icon color
}));

export default function MiniPlayer() {
  const [paused, setPaused] = React.useState(true);

  return (
    <PlayerContainer>
      <CoverArt>
        <PlayArrowRoundedIcon fontSize="small" />
      </CoverArt>

      <Box sx={{ flexGrow: 1, minWidth: 0, mr: 1 }}>
        <Typography variant="subtitle2" noWrap sx={{ fontWeight: 700, color: 'text.primary' }}>
          CEO Interview_Final.mp3
        </Typography>
        <Typography variant="caption" noWrap sx={{ color: 'text.secondary' }}>
          Ready to Edit • 04:20
        </Typography>
      </Box>

      <Box sx={{ display: 'flex', gap: 0 }}>
        <IconButton size="small" sx={{ color: 'text.secondary' }}>
          <SkipPreviousRoundedIcon />
        </IconButton>
        <IconButton
          onClick={() => setPaused(!paused)}
          sx={{
            color: 'text.primary',
            width: 44, height: 44,
            bgcolor: 'rgba(255,255,255,0.1)',
            '&:hover': { bgcolor: 'rgba(255,255,255,0.2)' }
          }}
        >
          {paused ? <PlayArrowRoundedIcon fontSize="medium" /> : <PauseRoundedIcon fontSize="medium" />}
        </IconButton>
        <IconButton size="small" sx={{ color: 'text.secondary' }}>
          <SkipNextRoundedIcon />
        </IconButton>
      </Box>
    </PlayerContainer>
  );
}
