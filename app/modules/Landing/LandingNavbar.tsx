'use client';
import * as React from 'react';
import { AppBar, Toolbar, Button, Container, Box, Typography } from '@mui/material';

export default function LandingNavbar() {
  return (
    <AppBar position="fixed" sx={{ boxShadow: 0, mt: 2 }}>
      <Container maxWidth="lg">
        <Toolbar variant="regular" sx={{
            display: 'flex', justifyContent: 'space-between', borderRadius: '999px',
            bgcolor: 'rgba(0,0,0,0.4)', backdropFilter: 'blur(24px)', border: '1px solid rgba(255,255,255,0.1)'
        }}>
          <Typography variant="h6" fontWeight="bold" sx={{ flexGrow: 1 }}>SOUNDSCRIBE</Typography>
          <Box sx={{ display: { xs: 'none', md: 'flex' }, gap: 2 }}>
            <Button color="inherit" href="#features">Features</Button>
            <Button color="inherit" href="#pricing">Pricing</Button>
            <Button color="primary" variant="contained" href="/workspace">Get Started</Button>
          </Box>
        </Toolbar>
      </Container>
    </AppBar>
  );
}
