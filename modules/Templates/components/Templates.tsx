'use client';

import * as React from 'react';
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import TemplateIcon from '@mui/icons-material/ContentCopy';

export default function TemplatesModule() {
  return (
    <Box sx={{ p: 3 }}>
      <Paper sx={{ p: 6, textAlign: 'center' }}>
        <TemplateIcon sx={{ fontSize: 80, mb: 2, color: 'primary.main' }} />
        <Typography variant="h5" gutterBottom>
          Templates
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Create and manage transcription templates, dubbing workflows, and project presets.
        </Typography>
      </Paper>
    </Box>
  );
}
