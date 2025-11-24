'use client';
import * as React from 'react';
import { Box, Container, Grid, Typography, Link } from '@mui/material';

export default function LandingFooter() {
  return (
    <Box component="footer" sx={{ bgcolor: 'background.paper', py: 6, borderTop: '1px solid rgba(255,255,255,0.1)' }}>
      <Container maxWidth="lg">
        <Grid container spacing={4} justify="space-between">
           <Grid item xs={12} sm={4}>
             <Typography variant="h6" color="text.primary" gutterBottom>SOUNDSCRIBE</Typography>
             <Typography variant="body2" color="text.secondary">AI Transcription for everyone.</Typography>
           </Grid>
           <Grid item xs={6} sm={4}>
             <Typography variant="h6" color="text.primary" gutterBottom>Product</Typography>
             <Link href="#" color="text.secondary" display="block">Features</Link>
             <Link href="#" color="text.secondary" display="block">Pricing</Link>
           </Grid>
           <Grid item xs={6} sm={4}>
             <Typography variant="h6" color="text.primary" gutterBottom>Legal</Typography>
             <Link href="#" color="text.secondary" display="block">Privacy</Link>
             <Link href="#" color="text.secondary" display="block">Terms</Link>
           </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
