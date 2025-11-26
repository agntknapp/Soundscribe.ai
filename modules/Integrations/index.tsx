'use client';

<<<<<<< HEAD
export { default as IntegrationsModule } from './components/Integrations';
=======
import * as React from 'react';
import {
  Container,
  Paper,
  Typography,
  Button
} from '@mui/material';
import Grid from '@mui/material/Grid';
import IntegrationIcon from '@mui/icons-material/Extension';

export default function IntegrationsModule() {
  return (
    <Container maxWidth="sm" sx={{ height: '100vh' }}>
      <Paper elevation={3} sx={{ height: '100%', p: 2 }}>
        <Grid
          container
          spacing={2}
          direction="column"
          alignItems="stretch"
        >
          {/* Module Icon (Optional Feature) */}
          <Grid size={{ xs: 12 }} sx={{ textAlign: 'center', mt: 2 }}>
            <IntegrationIcon sx={{ fontSize: 80, color: 'primary.main' }} />
          </Grid>

          {/* Module Title */}
          <Grid size={{ xs: 12 }}>
            <Typography variant="h6" component="h1">
              Integrations
            </Typography>
          </Grid>

          {/* Module Content */}
          <Grid size={{ xs: 12 }}>
            <Typography variant="body1">
              Connect with external services like Zapier, Make, Slack, and more.
            </Typography>
          </Grid>

          {/* Actions */}
          <Grid size={{ xs: 12 }}>
            <Button
              variant="contained"
              color="primary"
              aria-label="Connect Integration"
              fullWidth
            >
              Connect Service
            </Button>
          </Grid>

          <Grid size={{ xs: 12 }}>
            <Button
              variant="outlined"
              color="primary"
              aria-label="View Available Integrations"
              fullWidth
            >
              View All
            </Button>
          </Grid>
        </Grid>
      </Paper>
    </Container>
  );
}
>>>>>>> ad7e644 (refactor: align all modules with GS-7.5 and Material UI v7 Grid API)
