'use client';

import * as React from 'react';
import {
  Container,
  Paper,
  Typography,
  Button
} from '@mui/material';
import Grid from '@mui/material/Grid';
import AnalyticsIcon from '@mui/icons-material/Analytics';

export default function AnalyticsModule() {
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
            <AnalyticsIcon sx={{ fontSize: 80, color: 'primary.main' }} />
          </Grid>

          {/* Module Title */}
          <Grid size={{ xs: 12 }}>
            <Typography variant="h6" component="h1">
              Analytics
            </Typography>
          </Grid>

          {/* Module Content */}
          <Grid size={{ xs: 12 }}>
            <Typography variant="body1">
              View detailed insights and metrics about your transcriptions, translations, and dubbing projects.
            </Typography>
          </Grid>

          {/* Actions */}
          <Grid size={{ xs: 12 }}>
            <Button
              variant="contained"
              color="primary"
              aria-label="View Analytics Dashboard"
              fullWidth
            >
              View Dashboard
            </Button>
          </Grid>

          <Grid size={{ xs: 12 }}>
            <Button
              variant="outlined"
              color="primary"
              aria-label="Export Analytics Report"
              fullWidth
            >
              Export Report
            </Button>
          </Grid>
        </Grid>
      </Paper>
    </Container>
  );
}
