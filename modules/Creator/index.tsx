'use client';

import * as React from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Paper from '@mui/material/Paper';
import VideoFileIcon from '@mui/icons-material/VideoFile';

export default function CreatorModule() {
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
        <VideoFileIcon
          sx={{
            fontSize: 80,
            color: 'secondary.main',
            mb: 2,
          }}
        />
        <Typography variant="h4" gutterBottom>
          Creator Workflow
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Video editing and dubbing features coming soon
        </Typography>
      </Paper>
    </Box>
  );
}
