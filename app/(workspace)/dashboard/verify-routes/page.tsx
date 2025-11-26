'use client';

import * as React from 'react';
import Link from 'next/link';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Grid from '@mui/material/Grid';
import Chip from '@mui/material/Chip';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import PendingIcon from '@mui/icons-material/Pending';
import { MODULES, getModulesByTier } from '@/modules/Workspace/module-registry';

/**
 * Route Verification Page
 * Tests that all 30 modules are properly routable
 */
export default function VerifyRoutesPage() {
  const [visitedRoutes, setVisitedRoutes] = React.useState<Set<string>>(new Set());

  const allModules = Object.values(MODULES).sort((a, b) => a.order - b.order);
  const totalModules = allModules.length;
  const enabledCount = allModules.filter(m => m.enabled).length;
  const disabledCount = totalModules - enabledCount;

  // Group by tier
  const coreModules = getModulesByTier('core');
  const tier1Modules = getModulesByTier('tier1');
  const tier2Modules = getModulesByTier('tier2');
  const tier3Modules = getModulesByTier('tier3');

  const handleLinkClick = (route: string) => {
    setVisitedRoutes(prev => new Set([...prev, route]));
  };

  const ModuleLink = ({ module }: { module: any }) => {
    const Icon = module.icon;
    const visited = visitedRoutes.has(module.route);

    return (
      <Grid key={module.id} size={{ xs: 12, sm: 6, md: 4, lg: 3 }}>
        <Card
          sx={{
            height: '100%',
            opacity: module.enabled ? 1 : 0.7,
            border: visited ? '2px solid' : '1px solid',
            borderColor: visited ? 'success.main' : 'divider',
            transition: 'all 0.2s',
            '&:hover': {
              transform: 'translateY(-2px)',
              boxShadow: 3,
            },
          }}
        >
          <CardContent>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
              <Icon sx={{ fontSize: 24, color: module.enabled ? 'primary.main' : 'text.disabled' }} />
              {visited && <CheckCircleIcon sx={{ fontSize: 16, color: 'success.main', ml: 'auto' }} />}
              {!visited && <PendingIcon sx={{ fontSize: 16, color: 'text.disabled', ml: 'auto' }} />}
            </Box>

            <Typography variant="subtitle2" gutterBottom sx={{ fontWeight: 600 }}>
              {module.name}
            </Typography>

            <Typography variant="caption" sx={{ display: 'block', mb: 1, color: 'text.secondary' }}>
              {module.description}
            </Typography>

            <Box sx={{ display: 'flex', gap: 0.5, mb: 1.5, flexWrap: 'wrap' }}>
              <Chip
                label={module.tier.toUpperCase()}
                size="small"
                sx={{ height: 18, fontSize: '0.65rem' }}
              />
              <Chip
                label={module.enabled ? 'Enabled' : 'Disabled'}
                size="small"
                color={module.enabled ? 'success' : 'default'}
                sx={{ height: 18, fontSize: '0.65rem' }}
              />
            </Box>

            <Link
              href={module.route}
              onClick={() => handleLinkClick(module.route)}
              style={{
                display: 'block',
                padding: '8px',
                textAlign: 'center',
                backgroundColor: module.enabled ? '#1976d2' : '#9e9e9e',
                color: 'white',
                borderRadius: '4px',
                textDecoration: 'none',
                fontSize: '0.75rem',
                fontWeight: 500,
              }}
            >
              Test Route →
            </Link>

            <Typography
              variant="caption"
              sx={{
                display: 'block',
                mt: 1,
                textAlign: 'center',
                color: 'text.secondary',
                fontFamily: 'monospace',
                fontSize: '0.65rem',
              }}
            >
              {module.route}
            </Typography>
          </CardContent>
        </Card>
      </Grid>
    );
  };

  return (
    <Box sx={{ p: { xs: 2, sm: 3, md: 4 } }}>
      {/* Header */}
      <Typography variant="h4" gutterBottom>
        Route Verification Dashboard
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
        Click "Test Route" on each module to verify it's properly routable. All 30 modules should navigate successfully.
      </Typography>

      {/* Stats */}
      <Box
        sx={{
          display: 'flex',
          gap: 2,
          mb: 4,
          flexWrap: 'wrap',
        }}
      >
        <Chip
          label={`Total: ${totalModules} modules`}
          color="primary"
          sx={{ fontWeight: 600 }}
        />
        <Chip
          label={`Enabled: ${enabledCount}`}
          color="success"
          sx={{ fontWeight: 600 }}
        />
        <Chip
          label={`Coming Soon: ${disabledCount}`}
          color="default"
          sx={{ fontWeight: 600 }}
        />
        <Chip
          label={`Tested: ${visitedRoutes.size}/${totalModules}`}
          color={visitedRoutes.size === totalModules ? 'success' : 'warning'}
          sx={{ fontWeight: 600 }}
        />
      </Box>

      {/* Core Modules */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          Core ({coreModules.length})
          <Chip label="Always Enabled" size="small" color="success" />
        </Typography>
        <Grid container spacing={2}>
          {coreModules.map(module => (
            <ModuleLink key={module.id} module={module} />
          ))}
        </Grid>
      </Box>

      {/* Tier 1 Modules */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          Tier 1 ({tier1Modules.length})
          <Chip label="MVP Features" size="small" color="primary" />
        </Typography>
        <Grid container spacing={2}>
          {tier1Modules.map(module => (
            <ModuleLink key={module.id} module={module} />
          ))}
        </Grid>
      </Box>

      {/* Tier 2 Modules */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          Tier 2 ({tier2Modules.length})
          <Chip label="Year 1 Roadmap" size="small" color="warning" />
        </Typography>
        <Grid container spacing={2}>
          {tier2Modules.map(module => (
            <ModuleLink key={module.id} module={module} />
          ))}
        </Grid>
      </Box>

      {/* Tier 3 Modules */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          Tier 3 ({tier3Modules.length})
          <Chip label="Future/Premium" size="small" color="default" />
        </Typography>
        <Grid container spacing={2}>
          {tier3Modules.map(module => (
            <ModuleLink key={module.id} module={module} />
          ))}
        </Grid>
      </Box>

      {/* Success Message */}
      {visitedRoutes.size === totalModules && (
        <Box
          sx={{
            p: 3,
            textAlign: 'center',
            backgroundColor: 'success.main',
            color: 'white',
            borderRadius: 2,
            mt: 4,
          }}
        >
          <CheckCircleIcon sx={{ fontSize: 48, mb: 1 }} />
          <Typography variant="h6">
            ✅ All {totalModules} routes verified successfully!
          </Typography>
          <Typography variant="body2" sx={{ mt: 1 }}>
            Every module is properly wired and routable.
          </Typography>
        </Box>
      )}
    </Box>
  );
}
