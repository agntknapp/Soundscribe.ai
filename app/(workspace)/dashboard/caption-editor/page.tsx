'use client';

import * as React from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Alert from '@mui/material/Alert';
import ChatIcon from '@mui/icons-material/Chat';
import { MODULES } from '@/modules/Workspace/module-registry';

export default function CaptionEditorPage() {
  const module = MODULES.caption_editor;

  return (
    <Box sx={{ p: { xs: 2, sm: 3, md: 4 } }}>
      {/* Page Header */}
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 4 }}>
        <ChatIcon sx={{ fontSize: 40, color: 'primary.main' }} />
        <Box>
          <Typography variant="h4">{module.name}</Typography>
          <Typography variant="body2" color="text.secondary">
            {module.description}
          </Typography>
        </Box>
      </Box>

      {/* Info Alert */}
      <Alert severity="info" sx={{ mb: 3 }}>
        <Typography variant="body2" sx={{ fontWeight: 500 }}>
          ✅ Route is working! Module: <strong>{module.id}</strong>
        </Typography>
        <Typography variant="caption" sx={{ display: 'block', mt: 0.5 }}>
          Tier: {module.tier.toUpperCase()} | Status: {module.enabled ? 'Enabled' : 'Disabled'}
        </Typography>
      </Alert>

      {/* Placeholder Content */}
      <Card>
        <CardContent>
          <Typography variant="h6" gutterBottom>
            Caption Editor Module
          </Typography>
          <Typography variant="body2" color="text.secondary" paragraph>
            This module will provide advanced caption editing tools including styling, positioning, animations,
            and real-time preview for creating professional captions and subtitles.
          </Typography>

          <Box
            sx={{
              mt: 3,
              p: 4,
              textAlign: 'center',
              backgroundColor: 'action.hover',
              borderRadius: 2,
              border: '1px dashed',
              borderColor: 'divider',
            }}
          >
            <Typography variant="body2" color="text.secondary">
              💬 Feature implementation coming soon
            </Typography>
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
}
