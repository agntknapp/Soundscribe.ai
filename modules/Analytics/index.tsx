'use client';

import * as React from 'react';
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import AnalyticsIcon from '@mui/icons-material/Analytics';

export default function AnalyticsModule() {
  return (
    <Box sx={{ p: 3 }}>
      <Paper sx={{ p: 6, textAlign: 'center' }}>
        <AnalyticsIcon sx={{ fontSize: 80, mb: 2, color: 'primary.main' }} />
        <Typography variant="h5" gutterBottom>
          Analytics
        </Typography>
        <Typography variant="body2" color="text.secondary">
          View detailed insights and metrics about your transcriptions, translations, and dubbing projects.
        </Typography>
      </Paper>
    </Box>
  );
}
