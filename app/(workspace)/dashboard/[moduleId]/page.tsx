'use client';

import * as React from 'react';
import { useParams } from 'next/navigation';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Alert from '@mui/material/Alert';
import { getModule } from '@/modules/Workspace/module-registry';

export default function ModulePage() {
  const params = useParams();
  const moduleId = (params?.moduleId as string) || '';

  // Convert URL format (hyphen) to registry key format (underscore)
  // e.g., 'transcript-editor' → 'transcript_editor'
  const registryKey = moduleId.replace(/-/g, '_');
  const module = getModule(registryKey);

  // Module not found or invalid
  if (!moduleId || !module) {
    return (
      <Box sx={{ p: 3 }}>
        <Alert severity="error">
          <Typography variant="h6">Module not found</Typography>
          <Typography variant="body2" sx={{ mt: 1 }}>
            The module "{moduleId}" does not exist in the registry.
          </Typography>
        </Alert>
      </Box>
    );
  }

  // Module exists but is disabled
  if (!module.enabled) {
    return (
      <Box sx={{ p: 3 }}>
        {/* Page Header */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 4 }}>
          {React.createElement(module.icon, {
            sx: { fontSize: 40, color: 'primary.main' },
          })}
          <Typography variant="h4">{module.name}</Typography>
        </Box>

        {/* Coming Soon Message */}
        <Alert severity="info" sx={{ mb: 3 }}>
          <Typography variant="body1" sx={{ fontWeight: 500 }}>
            This module is coming soon
          </Typography>
          <Typography variant="body2" sx={{ mt: 1 }}>
            {module.description}
          </Typography>
        </Alert>

        {/* Placeholder */}
        <Box
          sx={{
            p: 4,
            textAlign: 'center',
            backgroundColor: 'action.hover',
            borderRadius: 2,
            border: '1px dashed',
            borderColor: 'divider',
          }}
        >
          <Typography variant="body2" color="text.secondary">
            This feature is currently under development and will be available soon.
          </Typography>
        </Box>
      </Box>
    );
  }

  // Module is enabled - render placeholder
  return (
    <Box sx={{ p: 3 }}>
      {/* Page Header */}
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 4 }}>
        {React.createElement(module.icon, {
          sx: { fontSize: 40, color: 'primary.main' },
        })}
        <Typography variant="h4">{module.name}</Typography>
      </Box>

      {/* Module Description */}
      <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
        {module.description}
      </Typography>

      {/* Placeholder Content */}
      <Box
        sx={{
          p: 4,
          textAlign: 'center',
          backgroundColor: 'action.hover',
          borderRadius: 2,
          border: '1px dashed',
          borderColor: 'divider',
        }}
      >
        <Typography variant="body2" color="text.secondary">
          Module content will be implemented here.
        </Typography>
      </Box>
    </Box>
  );
}
