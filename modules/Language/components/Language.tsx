'use client';

import * as React from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Paper from '@mui/material/Paper';
import TranslateIcon from '@mui/icons-material/Translate';

export default function LanguageModule() {
  return (
    <Box
      sx={{
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        p: 3,
      }}
    >
      <Paper
        elevation={2}
        sx={{
          p: 6,
          textAlign: 'center',
          maxWidth: 500,
        }}
      >
        <TranslateIcon
          sx={{
            fontSize: 80,
            color: 'primary.main',
            mb: 2,
          }}
        />
        <Typography variant="h4" gutterBottom>
          Language Workflow
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Translation and localization features coming soon
        </Typography>
      </Paper>
    </Box>
  );
}
