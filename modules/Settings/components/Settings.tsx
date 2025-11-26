'use client';

import * as React from 'react';
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import SettingsIcon from '@mui/icons-material/Settings';

export default function SettingsModule() {
  return (
    <Box sx={{ p: 3 }}>
      <Paper sx={{ p: 6, textAlign: 'center' }}>
        <SettingsIcon sx={{ fontSize: 80, mb: 2, color: 'primary.main' }} />
        <Typography variant="h5" gutterBottom>
          Settings
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Configure workspace preferences, language defaults, voice settings, and API integrations.
        </Typography>
      </Paper>
    </Box>
  );
}
