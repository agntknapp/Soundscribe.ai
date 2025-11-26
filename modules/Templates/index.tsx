'use client';

<<<<<<< HEAD
export { default as TemplatesModule } from './components/Templates';
=======
import * as React from 'react';
import {
  Container,
  Paper,
  Typography,
  Button
} from '@mui/material';
import Grid from '@mui/material/Grid';
import TemplateIcon from '@mui/icons-material/ContentCopy';

export default function TemplatesModule() {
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
            <TemplateIcon sx={{ fontSize: 80, color: 'primary.main' }} />
          </Grid>

          {/* Module Title */}
          <Grid size={{ xs: 12 }}>
            <Typography variant="h6" component="h1">
              Templates
            </Typography>
          </Grid>

          {/* Module Content */}
          <Grid size={{ xs: 12 }}>
            <Typography variant="body1">
              Create and manage transcription templates, dubbing workflows, and project presets.
            </Typography>
          </Grid>

          {/* Actions */}
          <Grid size={{ xs: 12 }}>
            <Button
              variant="contained"
              color="primary"
              aria-label="Create New Template"
              fullWidth
            >
              Create Template
            </Button>
          </Grid>

          <Grid size={{ xs: 12 }}>
            <Button
              variant="outlined"
              color="primary"
              aria-label="Browse Template Library"
              fullWidth
            >
              Browse Library
            </Button>
          </Grid>
        </Grid>
      </Paper>
    </Container>
  );
}
>>>>>>> ad7e644 (refactor: align all modules with GS-7.5 and Material UI v7 Grid API)
