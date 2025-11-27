'use client';

import * as React from 'react';
import Container from '@mui/material/Container';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';

/**
 * TEMPORARY STUB - Overview Page
 *
 * This page will be rebuilt in Phase 2 as a flat icon grid (MD2 compliant)
 * showing all modules from the registry without grouping/nesting.
 */
export default function OverviewPage() {
  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Paper elevation={3} sx={{ p: 4, textAlign: 'center' }}>
        <Typography variant="h4" gutterBottom>
          Overview Module
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mt: 2 }}>
          This page is being rebuilt as a flat icon grid app drawer.
        </Typography>
        <Box sx={{ mt: 4, p: 3, bgcolor: 'action.hover', borderRadius: 1 }}>
          <Typography variant="body2" color="text.secondary">
            Phase 1: Infrastructure cleanup in progress
            <br />
            Phase 2: Will rebuild as MD2-compliant flat icon grid
          </Typography>
        </Box>
      </Paper>
    </Container>
  );
}
