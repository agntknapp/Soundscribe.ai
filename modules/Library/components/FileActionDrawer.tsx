'use client';

import * as React from 'react';
import Box from '@mui/material/Box';
import SwipeableDrawer from '@mui/material/SwipeableDrawer';
import Dialog from '@mui/material/Dialog';
import DialogContent from '@mui/material/DialogContent';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import Grid from '@mui/material/Grid';
import Divider from '@mui/material/Divider';
import { useMediaQuery, useTheme } from '@mui/material';
import RecordVoiceOverIcon from '@mui/icons-material/RecordVoiceOver';
import TranslateIcon from '@mui/icons-material/Translate';
import FileDownloadIcon from '@mui/icons-material/FileDownload';
import EditIcon from '@mui/icons-material/Edit';
import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import { ProjectFile } from '../mockData';

interface FileActionDrawerProps {
  file: ProjectFile | null;
  open: boolean;
  onClose: () => void;
  onOpen?: () => void;
}

function ActionContent({
  file,
  onClose,
}: {
  file: ProjectFile;
  onClose: () => void;
}) {
  const handleAction = (action: string) => {
    console.log(`Navigating to ${action} with ID: ${file.id}`);
    onClose();
  };

  const isVideo = file.type === 'video';
  const isReady = file.status === 'ready';
  const isDraft = file.status === 'draft';

  const primaryButtonText = isDraft ? 'Resume Editing' : 'Open Editor';
  const primaryButtonIcon = isDraft ? <PlayArrowIcon /> : <EditIcon />;

  return (
    <Box sx={{ px: 3, pt: 3, pb: 3 }}>
      {/* Header */}
      <Box sx={{ mb: 3 }}>
        <Typography variant="h6" gutterBottom>
          {file.filename}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          {file.duration} • {file.createdAt}
        </Typography>
      </Box>

      {/* Primary Action */}
      <Button
        variant="contained"
        size="large"
        fullWidth
        startIcon={primaryButtonIcon}
        onClick={() => handleAction('Editor')}
        disabled={file.status === 'processing'}
        sx={{
          py: 1.5,
          mb: 3,
          textTransform: 'none',
          fontSize: '1rem',
        }}
      >
        {file.status === 'processing'
          ? `Processing... ${file.progress || 0}%`
          : primaryButtonText}
      </Button>

      <Divider sx={{ mb: 3 }} />

      {/* Smart Actions Grid */}
      <Typography
        variant="overline"
        color="text.secondary"
        sx={{ display: 'block', mb: 2 }}
      >
        Quick Actions
      </Typography>

      <Grid container spacing={2}>
        {/* Dubbing - Only for videos */}
        {isVideo && (
          <Grid size={{ xs: 4 }}>
            <Box
              sx={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 1,
              }}
            >
              <IconButton
                onClick={() => handleAction('Dubbing')}
                sx={{
                  bgcolor: 'action.hover',
                  width: 64,
                  height: 64,
                  '&:hover': {
                    bgcolor: 'action.selected',
                  },
                }}
              >
                <RecordVoiceOverIcon fontSize="large" />
              </IconButton>
              <Typography variant="caption" align="center">
                Dubbing
              </Typography>
            </Box>
          </Grid>
        )}

        {/* Translate - Always show */}
        <Grid size={{ xs: 4 }}>
          <Box
            sx={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 1,
            }}
          >
            <IconButton
              onClick={() => handleAction('Translate')}
              sx={{
                bgcolor: 'action.hover',
                width: 64,
                height: 64,
                '&:hover': {
                  bgcolor: 'action.selected',
                },
              }}
            >
              <TranslateIcon fontSize="large" />
            </IconButton>
            <Typography variant="caption" align="center">
              Translate
            </Typography>
          </Box>
        </Grid>

        {/* Export - Only if Ready */}
        {isReady && (
          <Grid size={{ xs: 4 }}>
            <Box
              sx={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 1,
              }}
            >
              <IconButton
                onClick={() => handleAction('Export')}
                sx={{
                  bgcolor: 'action.hover',
                  width: 64,
                  height: 64,
                  '&:hover': {
                    bgcolor: 'action.selected',
                  },
                }}
              >
                <FileDownloadIcon fontSize="large" />
              </IconButton>
              <Typography variant="caption" align="center">
                Export
              </Typography>
            </Box>
          </Grid>
        )}
      </Grid>
    </Box>
  );
}

export default function FileActionDrawer({
  file,
  open,
  onClose,
  onOpen = () => {},
}: FileActionDrawerProps) {
  const theme = useTheme();
  const mdUp = useMediaQuery(theme.breakpoints.up('md'));

  if (!file) return null;

  // Desktop: Use Dialog
  if (mdUp) {
    return (
      <Dialog
        open={open}
        onClose={onClose}
        maxWidth="sm"
        fullWidth
        PaperProps={{
          sx: {
            borderRadius: 2,
          },
        }}
      >
        <DialogContent sx={{ p: 0 }}>
          <ActionContent file={file} onClose={onClose} />
        </DialogContent>
      </Dialog>
    );
  }

  // Mobile: Use SwipeableDrawer
  return (
    <SwipeableDrawer
      anchor="bottom"
      open={open}
      onClose={onClose}
      onOpen={onOpen}
      disableSwipeToOpen
      PaperProps={{
        sx: {
          borderTopLeftRadius: 16,
          borderTopRightRadius: 16,
        },
      }}
    >
      <ActionContent file={file} onClose={onClose} />
    </SwipeableDrawer>
  );
}
