'use client';

<<<<<<< HEAD
export { default as CreatorModule } from './components/Creator';
=======
import * as React from 'react';
import {
  Container,
  Paper,
  Typography,
  Button
} from '@mui/material';
import Grid from '@mui/material/Grid';
import VideoFileIcon from '@mui/icons-material/VideoFile';

export default function CreatorModule() {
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
            <VideoFileIcon sx={{ fontSize: 80, color: 'secondary.main' }} />
          </Grid>

          {/* Module Title */}
          <Grid size={{ xs: 12 }}>
            <Typography variant="h6" component="h1">
              Creator Workflow
            </Typography>
          </Grid>

          {/* Module Content */}
          <Grid size={{ xs: 12 }}>
            <Typography variant="body1">
              Video editing and dubbing features coming soon
            </Typography>
          </Grid>

          {/* Actions */}
          <Grid size={{ xs: 12 }}>
            <Button
              variant="contained"
              color="primary"
              aria-label="Get Started with Creator Tools"
              fullWidth
            >
              Get Started
            </Button>
          </Grid>

          <Grid size={{ xs: 12 }}>
            <Button
              variant="outlined"
              color="primary"
              aria-label="Learn More About Creator Workflow"
              fullWidth
            >
              Learn More
            </Button>
          </Grid>
        </Grid>
      </Paper>
    </Container>
  );
}
>>>>>>> ad7e644 (refactor: align all modules with GS-7.5 and Material UI v7 Grid API)
