'use client';
import * as React from 'react';
import { Box, Container, Stack, Typography, Button, InputBase } from '@mui/material';

export default function LandingHero() {
  return (
    <Box sx={{ pt: { xs: 14, sm: 20 }, pb: { xs: 8, sm: 12 } }}>
      <Container maxWidth="md" sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
        <Typography variant="h1" sx={{ mb: 2 }}>
          Transcribe Audio <br />
          <Box component="span" sx={{ color: 'primary.main' }}>Instantly</Box>
        </Typography>
        <Typography color="text.secondary" sx={{ mb: 4, maxWidth: 600, fontSize: '1.2rem' }}>
          99% accuracy. Speaker detection. No credit card required.
        </Typography>
        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ width: '100%', maxWidth: 500 }}>
           <InputBase placeholder="Enter your email" sx={{ flex: 1, bgcolor: 'rgba(255,255,255,0.05)', borderRadius: '50px', px: 3, border: '1px solid rgba(255,255,255,0.1)', color: 'white' }} />
           <Button variant="contained" size="large">Start Now</Button>
        </Stack>
      </Container>
    </Box>
  );
}
