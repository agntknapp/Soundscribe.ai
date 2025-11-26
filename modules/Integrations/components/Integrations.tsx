'use client';

import * as React from 'react';
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import IntegrationIcon from '@mui/icons-material/Extension';

export default function IntegrationsModule() {
  return (
    <Box sx={{ p: 3 }}>
      <Paper sx={{ p: 6, textAlign: 'center' }}>
        <IntegrationIcon sx={{ fontSize: 80, mb: 2, color: 'primary.main' }} />
        <Typography variant="h5" gutterBottom>
          Integrations
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Connect with external services like Zapier, Make, Slack, and more.
        </Typography>
      </Paper>
    </Box>
  );
}
