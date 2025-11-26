'use client';

import Container from '@mui/material/Container';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Grid from '@mui/material/Grid'; // ✅ Updated to v7 Grid2

export default function GoldStandardModule() {
  return (
    <Container maxWidth="sm" sx={{ height: '100vh', fontFamily: 'Roboto, sans-serif' }}>
      <Paper
        elevation={3}
        sx={{
          height: '100%',
          p: 2,
          bgcolor: 'background.paper',
          opacity: 0.95,              // ✅ Transparency adjustment
          backdropFilter: 'blur(4px)', // ✅ Layering effect
        }}
        aria-label="Gold Standard Module container"
      >
        <Grid container spacing={2} direction="column" alignItems="stretch" aria-label="Module layout">
          
          {/* Module Title */}
          <Grid xs={12}>
            <Typography variant="h6" component="h1" aria-label="Module Title">
              Module Title
            </Typography>
          </Grid>

          {/* Module Content */}
          <Grid xs={12}>
            <Typography variant="body1" aria-label="Module Content">
              This is the body content of the module. It uses the approved Typography variant and Roboto font.
            </Typography>
          </Grid>

          {/* Actions */}
          <Grid xs={12}>
            <Button
              variant="contained"
              color="primary"
              aria-label="Primary Action"
              fullWidth
            >
              Primary Action
            </Button>
          </Grid>

          <Grid xs={12}>
            <Button
              variant="outlined"
              color="primary"
              aria-label="Secondary Action"
              fullWidth
            >
              Secondary Action
            </Button>
          </Grid>
        </Grid>
      </Paper>
    </Container>
  );
}
