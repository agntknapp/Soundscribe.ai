'use client';

import * as React from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { MODULES } from '@/modules/Workspace/module-registry';

export default function WorkspacemanagementPage() {
  const module = MODULES.workspace_management;
  const Icon = module.icon;

  return (
    <Box sx={{ p: 3 }}>
      {/* Page Header */}
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 4 }}>
        <Icon sx={{ fontSize: 40, color: 'primary.main' }} />
        <Typography variant="h4">{module.name}</Typography>
      </Box>

      {/* Placeholder Content */}
      <Typography variant="body1" color="text.secondary" sx={{ mb: 2 }}>
        {module.description}
      </Typography>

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
          This module is under development. Content will be added soon.
        </Typography>
      </Box>
    </Box>
  );
}
