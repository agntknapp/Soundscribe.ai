'use client';

import * as React from 'react';
import { useRouter } from 'next/navigation';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Card from '@mui/material/Card';
import CardActionArea from '@mui/material/CardActionArea';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import { getEnabledModules, MODULES } from '@/modules/Workspace/module-registry';

export default function ModulesPage() {
  const router = useRouter();
  // Temporarily showing all 30 modules (enabled + disabled) for navigation testing
  // TODO: Switch back to getEnabledModules() after diagnosing swipe/navigation issues
  const modules = Object.values(MODULES).sort((a, b) => a.name.localeCompare(b.name));

  return (
    <Box sx={{ p: { xs: 2, sm: 3, md: 4 } }}>
      {/* Page Header */}
      <Typography variant="h4" gutterBottom sx={{ mb: { xs: 1, md: 2 } }}>
        All Modules (30 total)
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: { xs: 3, md: 4 } }}>
        Enabled and coming soon modules - tap to explore
      </Typography>

      {/* Modules Grid */}
      <Grid
        container
        spacing={{ xs: 2, sm: 2.5, md: 3 }}
      >
        {modules.map((module) => {
          const Icon = module.icon;

          return (
            <Grid
              size={{ xs: 6, sm: 4, md: 3, lg: 3 }}
              key={module.id}
            >
              <Card
                sx={{
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease-in-out',
                  backgroundColor: 'background.paper',
                  '&:hover': {
                    transform: 'translateY(-4px)',
                    boxShadow: (theme) => theme.shadows[8],
                  },
                  '&:active': {
                    transform: 'translateY(-2px)',
                  },
                }}
              >
                <CardActionArea
                  onClick={() => router.push(module.route)}
                  sx={{
                    flexGrow: 1,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    py: { xs: 2.5, sm: 3 },
                    px: 2,
                  }}
                >
                  {/* Icon */}
                  <Icon
                    sx={{
                      fontSize: { xs: 40, sm: 48, md: 56 },
                      mb: 1.5,
                      color: 'primary.main',
                      transition: 'color 0.2s',
                    }}
                  />

                  {/* Card Content with Name */}
                  <CardContent
                    sx={{
                      p: 0,
                      textAlign: 'center',
                      width: '100%',

                      '&:last-child': {
                        pb: 0,
                      },
                    }}
                  >
                    <Typography
                      variant="subtitle1"
                      component="h3"
                      sx={{
                        fontWeight: 600,
                        fontSize: { xs: '0.9rem', sm: '1rem', md: '1.1rem' },
                        lineHeight: 1.3,
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        display: '-webkit-box',
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: 'vertical',
                        color: 'text.primary',
                      }}
                    >
                      {module.name}
                    </Typography>
                  </CardContent>
                </CardActionArea>
              </Card>
            </Grid>
          );
        })}
      </Grid>
    </Box>
  );
}
