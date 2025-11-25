'use client';

import * as React from 'react';
import { useRouter } from 'next/navigation';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Paper from '@mui/material/Paper';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardActionArea from '@mui/material/CardActionArea';
import Typography from '@mui/material/Typography';
import { FEATURE_GROUPS, MODULE_REGISTRY } from '@/modules/Workspace/groupings';

export default function OverviewPage() {
  const router = useRouter();
  const [selectedGroupId, setSelectedGroupId] = React.useState<string | null>(null);

  const selectedGroup = FEATURE_GROUPS.find(g => g.id === selectedGroupId);

  return (
    <Box sx={{ p: 3 }}>
      {/* Page Title */}
      <Typography variant="h4" gutterBottom sx={{ mb: 4 }}>
        Dashboard
      </Typography>

      {/* Feature Groups Grid (Top Level) */}
      <Typography variant="h6" gutterBottom sx={{ mb: 2, color: 'text.secondary' }}>
        Select a workspace
      </Typography>

      <Grid container spacing={2} sx={{ mb: 6 }}>
        {FEATURE_GROUPS.map((group) => (
          <Grid key={group.id} size={{ xs: 12, sm: 6, md: 3 }}>
            <Card
              sx={{
                cursor: 'pointer',
                transition: 'all 0.2s ease-in-out',
                border: selectedGroupId === group.id ? `2px solid` : `1px solid`,
                borderColor: selectedGroupId === group.id ? 'primary.main' : 'divider',
                backgroundColor: selectedGroupId === group.id ? 'action.selected' : 'background.paper',
                '&:hover': {
                  transform: 'translateY(-2px)',
                  borderColor: 'primary.main',
                },
              }}
            >
              <CardActionArea onClick={() => setSelectedGroupId(group.id)}>
                <CardContent sx={{ textAlign: 'center' }}>
                  <Typography variant="h6" gutterBottom>
                    {group.name}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {group.description}
                  </Typography>
                </CardContent>
              </CardActionArea>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Nested Module Cards (Bottom Level) */}
      {selectedGroup && (
        <>
          <Box sx={{ mb: 2, display: 'flex', alignItems: 'center', gap: 2 }}>
            <Typography variant="h6" color="text.secondary">
              Modules in "{selectedGroup.name}"
            </Typography>
            <Typography
              variant="button"
              onClick={() => setSelectedGroupId(null)}
              sx={{
                cursor: 'pointer',
                color: 'primary.main',
                '&:hover': { textDecoration: 'underline' },
              }}
            >
              (Clear selection)
            </Typography>
          </Box>

          <Grid container spacing={2}>
            {selectedGroup.modules.map((moduleId) => {
              const module = MODULE_REGISTRY[moduleId as keyof typeof MODULE_REGISTRY];
              if (!module) return null;

              return (
                <Grid key={moduleId} size={{ xs: 12, sm: 6, md: 4 }}>
                  <Card
                    sx={{
                      cursor: 'pointer',
                      transition: 'all 0.2s ease-in-out',
                      height: '100%',
                      '&:hover': {
                        transform: 'translateY(-2px)',
                        boxShadow: 3,
                      },
                    }}
                  >
                    <CardActionArea
                      onClick={() => router.push(module.route)}
                      sx={{ height: '100%' }}
                    >
                      <CardContent
                        sx={{
                          display: 'flex',
                          flexDirection: 'column',
                          justifyContent: 'center',
                          alignItems: 'center',
                          minHeight: 150,
                          textAlign: 'center',
                        }}
                      >
                        <Typography variant="h6" gutterBottom>
                          {module.name}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          Click to open
                        </Typography>
                      </CardContent>
                    </CardActionArea>
                  </Card>
                </Grid>
              );
            })}
          </Grid>
        </>
      )}

      {/* Fallback: No group selected */}
      {!selectedGroup && (
        <Paper
          sx={{
            p: 4,
            textAlign: 'center',
            backgroundColor: 'action.hover',
          }}
        >
          <Typography variant="body1" color="text.secondary">
            Select a workspace above to see available modules
          </Typography>
        </Paper>
      )}
    </Box>
  );
}
