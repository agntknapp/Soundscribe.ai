'use client';
import * as React from 'react';
import { styled } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import MicIcon from '@mui/icons-material/Mic';
import VideocamIcon from '@mui/icons-material/Videocam';
import CircularProgress from '@mui/material/CircularProgress';

const RowRoot = styled('div')(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  padding: theme.spacing(1.5, 2),
  marginBottom: theme.spacing(1.5),
  backgroundColor: theme.palette.background.paper,
  borderRadius: 12, // Match Theme Shape
  border: `1px solid ${theme.palette.divider}`,
  transition: 'all 0.2s ease-in-out',
  cursor: 'pointer',
  '&:hover': {
    borderColor: theme.palette.primary.main,
    transform: 'translateY(-2px)',
  },
}));

const IconBox = styled('div')<{ status?: string }>(({ theme, status }) => ({
  width: 48,
  height: 48,
  borderRadius: 8,
  backgroundColor: status === 'processing'
    ? 'transparent'
    : theme.palette.action.hover,
  color: theme.palette.primary.main,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  marginRight: theme.spacing(2),
  flexShrink: 0,
}));

interface ProjectRowProps {
  title: string;
  date: string;
  type: 'audio' | 'video';
  status?: 'ready' | 'processing' | 'draft';
  onClick?: () => void;
}

export default function ProjectRow({ title, date, type, status = 'ready', onClick }: ProjectRowProps) {
  return (
    <RowRoot onClick={onClick}>
      <IconBox status={status}>
        {status === 'processing' ? (
          <CircularProgress size={24} thickness={4} color="inherit" />
        ) : type === 'video' ? (
          <VideocamIcon />
        ) : (
          <MicIcon />
        )}
      </IconBox>
      <Box sx={{ flexGrow: 1, minWidth: 0 }}>
        <Typography variant="subtitle2" noWrap sx={{ fontWeight: 600, color: 'text.primary' }}>
          {title}
        </Typography>
        <Typography variant="caption" sx={{ color: 'text.secondary' }} noWrap>
          {status === 'processing' ? 'Processing...' : date}
        </Typography>
      </Box>
      <IconButton size="small">
        <MoreVertIcon fontSize="small" />
      </IconButton>
    </RowRoot>
  );
}
