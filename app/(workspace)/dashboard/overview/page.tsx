'use client';

import * as React from 'react';
import { useRouter } from 'next/navigation';
import Container from '@mui/material/Container';
import Paper from '@mui/material/Paper';
import Grid from '@mui/material/Grid';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import { getEnabledModules } from '@/modules/Workspace/module-registry';

/**
 * Overview Module - MD2-Compliant App Drawer
 *
 * Displays all enabled modules as an icon grid (Android/iOS style)
 * Self-contained, follows Golden Standard structure
 */
export default function OverviewModule() {
  const router = useRouter();
  const enabledModules = getEnabledModules();

  const handleModuleClick = (route: string) => {
    router.push(route);
  };

  return (
    <Container
      maxWidth="sm"
      sx={{ height: '100vh', fontFamily: 'Roboto, sans-serif' }}
      aria-label="Overview Module Container"
    >
      <Paper
        elevation={3}
        sx={{
          height: '100%',
          p: 2,
          bgcolor: 'background.paper',
          opacity: 0.95,
          backdropFilter: 'blur(4px)',
        }}
        aria-label="Overview Module - App Drawer"
      >
        <Grid
          container
          spacing={2}
          direction="column"
          alignItems="stretch"
          aria-label="Module layout"
        >

          {/* Title */}
          <Grid size={{ xs: 12 }}>
            <Typography variant="h6" component="h1" aria-label="Workspace Overview">
              Workspace
            </Typography>
          </Grid>

          {/* Icon Grid */}
          <Grid size={{ xs: 12 }}>
            <Grid container spacing={2}>
              {enabledModules.map((module) => {
                const IconComponent = module.icon;

                return (
                  <Grid
                    key={module.id}
                    size={{ xs: 3, sm: 2, md: 2 }}
                    sx={{
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}
                  >
                    <IconButton
                      onClick={() => handleModuleClick(module.route)}
                      aria-label={`Open ${module.name}`}
                      sx={{
                        width: 64,
                        height: 64,
                        bgcolor: 'primary.light',
                        borderRadius: 2,
                        mb: 1,
                        '&:hover': {
                          bgcolor: 'primary.main',
                          transform: 'scale(1.05)',
                          boxShadow: 4,
                        },
                        transition: 'all 0.2s ease-in-out',
                      }}
                    >
                      <IconComponent sx={{ fontSize: 32, color: 'primary.contrastText' }} />
                    </IconButton>
                    <Typography
                      variant="caption"
                      sx={{
                        fontSize: '0.75rem',
                        maxWidth: 80,
                        textAlign: 'center',
                        lineHeight: 1.2,
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        display: '-webkit-box',
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: 'vertical',
                      }}
                      aria-label={module.name}
                    >
                      {module.name}
                    </Typography>
                  </Grid>
                );
              })}
            </Grid>
          </Grid>

        </Grid>
      </Paper>
    </Container>
  );
}
