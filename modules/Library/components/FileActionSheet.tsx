'use client';

import * as React from 'react';
import Box from '@mui/material/Box';
import Drawer from '@mui/material/Drawer';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import Grid from '@mui/material/Grid';
import Divider from '@mui/material/Divider';
import RecordVoiceOverIcon from '@mui/icons-material/RecordVoiceOver';
import TranslateIcon from '@mui/icons-material/Translate';
import FileDownloadIcon from '@mui/icons-material/FileDownload';
import EditIcon from '@mui/icons-material/Edit';
import { ProjectFile } from '../mockData';

interface FileActionSheetProps {
  file: ProjectFile | null;
  open: boolean;
  onClose: () => void;
}

export default function FileActionSheet({
  file,
  open,
  onClose,
}: FileActionSheetProps) {
  if (!file) return null;

  const handleAction = (action: string) => {
    console.log(`Navigating to ${action} with ID: ${file.id}`);
    onClose();
  };

  const isVideo = file.type === 'video';

  return (
    <Drawer
      anchor="bottom"
      open={open}
      onClose={onClose}
      PaperProps={{
        sx: {
          borderTopLeftRadius: 16,
          borderTopRightRadius: 16,
          pb: 3,
        },
      }}
    >
      <Box sx={{ px: 3, pt: 3, pb: 2 }}>
        {/* Header */}
        <Box sx={{ mb: 3 }}>
          <Typography variant="h6" gutterBottom>
            {file.filename}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {file.duration} • {new Date(file.createdAt).toLocaleDateString()}
          </Typography>
        </Box>

        {/* Primary Action */}
        <Button
          variant="contained"
          size="large"
          fullWidth
          startIcon={<EditIcon />}
          onClick={() => handleAction('Editor')}
          sx={{
            py: 1.5,
            mb: 3,
            textTransform: 'none',
            fontSize: '1rem',
          }}
        >
          {file.status === 'processing' ? 'Processing...' : 'Open Editor'}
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

          {/* Translate */}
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

          {/* Export */}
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
        </Grid>
      </Box>
    </Drawer>
  );
}
