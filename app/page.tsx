import * as React from 'react';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';

export default function Home() {
  return (
    <Box sx={{ my: 4, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
      <Typography variant="h2" component="h1" gutterBottom>
        Migration In Progress
      </Typography>
      <Typography variant="body1">
        MUI + App Router successfully installed.
      </Typography>
    </Box>
  );
}
