'use client';

import * as React from 'react';
import { useRouter } from 'next/navigation';
import Box from '@mui/material/Box';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Grid from '@mui/material/Grid';
import Card from '@mui/material/Card';
import CardActionArea from '@mui/material/CardActionArea';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import Chip from '@mui/material/Chip';
import SwipeableViews from 'react-swipeable-views';
import LockIcon from '@mui/icons-material/Lock';
import { MODULES } from '@/modules/Workspace/module-registry';

/**
 * Get all unique tiers from registry
 */
function getAllTiers(): Array<'core' | 'tier1' | 'tier2' | 'tier3'> {
  const tierSet = new Set<'core' | 'tier1' | 'tier2' | 'tier3'>();
  Object.values(MODULES).forEach((m) => {
    tierSet.add(m.tier);
  });
  return Array.from(tierSet).sort((a, b) => {
    const order = ['core', 'tier1', 'tier2', 'tier3'];
    return order.indexOf(a) - order.indexOf(b);
  });
}

/**
 * Get modules for a specific tier
 */
function getModulesByTier(tier: 'core' | 'tier1' | 'tier2' | 'tier3') {
  return Object.values(MODULES)
    .filter((m) => m.tier === tier)
    .sort((a, b) => a.name.localeCompare(b.name));
}

/**
 * Get tier display name with count
 */
function getTierLabel(tier: 'core' | 'tier1' | 'tier2' | 'tier3') {
  const names: Record<string, string> = {
    core: 'Core',
    tier1: 'Tier 1',
    tier2: 'Tier 2',
    tier3: 'Tier 3',
  };
  const modules = getModulesByTier(tier);
  return `${names[tier]} (${modules.length})`;
}

export default function ModulesPage() {
  const router = useRouter();
  const [tabIndex, setTabIndex] = React.useState(0);
  const tiers = getAllTiers();

  const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
    setTabIndex(newValue);
  };

  const handleSwipeChange = (index: number) => {
    setTabIndex(index);
  };

  // Calculate total modules
  const totalModules = Object.values(MODULES).length;
  const enabledModules = Object.values(MODULES).filter(m => m.enabled).length;

  // Debug: Log module counts on mount (development only)
  React.useEffect(() => {
    if (process.env.NODE_ENV === 'development') {
      console.log('=== Module Registry Debug ===');
      console.log('Total modules:', totalModules);
      console.log('Enabled modules:', enabledModules);
      console.log('Tiers:', tiers);
      tiers.forEach(tier => {
        const tierModules = getModulesByTier(tier);
        console.log(`${tier}:`, tierModules.length, 'modules', tierModules.map(m => m.name));
      });
    }
  }, []);

  return (
    <Box sx={{ p: { xs: 2, sm: 3, md: 4 }, pb: { xs: 2, sm: 3, md: 4 } }}>
      {/* Page Header */}
      <Typography variant="h4" gutterBottom sx={{ mb: 1 }}>
        All Modules
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
        Browse by tier - swipe or tap to navigate • {enabledModules} enabled, {totalModules - enabledModules} coming soon
      </Typography>
      <Typography variant="caption" color="text.secondary" sx={{ mb: 3, display: 'block' }}>
        Core: {getModulesByTier('core').length} | Tier 1: {getModulesByTier('tier1').length} | Tier 2: {getModulesByTier('tier2').length} | Tier 3: {getModulesByTier('tier3').length}
      </Typography>

      {/* Tier Tabs */}
      <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 3 }}>
        <Tabs
          value={tabIndex}
          onChange={handleTabChange}
          variant="scrollable"
          scrollButtons="auto"
          allowScrollButtonsMobile
          aria-label="Module tiers navigation"
          sx={{
            '& .MuiTab-root': {
              minWidth: { xs: 'auto', sm: 120 },
              px: { xs: 1.5, sm: 2 },
            },
          }}
        >
          {tiers.map((tier, index) => (
            <Tab
              key={tier}
              label={getTierLabel(tier)}
              id={`tier-tab-${index}`}
              aria-controls={`tier-panel-${index}`}
            />
          ))}
        </Tabs>
      </Box>

      {/* Swipeable Views with Module Grids */}
      <SwipeableViews
        index={tabIndex}
        onChangeIndex={handleSwipeChange}
        enableMouseEvents
        resistance
        animateHeight
        style={{
          minHeight: '400px',
          width: '100%',
        }}
        containerStyle={{
          width: '100%',
          alignItems: 'flex-start',
        }}
        slideStyle={{
          overflow: 'visible',
        }}
      >
        {tiers.map((tier, index) => {
          const modules = getModulesByTier(tier);

          return (
            <Box
              key={tier}
              role="tabpanel"
              id={`tier-panel-${index}`}
              aria-labelledby={`tier-tab-${index}`}
              sx={{
                p: 0,
                width: '100%',
                minHeight: '400px',
              }}
            >
              {/* Tier Header for Debugging */}
              <Typography
                variant="overline"
                sx={{
                  display: 'block',
                  mb: 2,
                  color: 'text.secondary',
                  fontWeight: 600,
                }}
              >
                {getTierLabel(tier)} - {modules.length} modules total
              </Typography>

              {/* Modules Grid for This Tier */}
              <Grid container spacing={{ xs: 2, sm: 2.5, md: 3 }}>
                {modules.map((module) => {
                  const Icon = module.icon;

                  return (
                    <Grid
                      key={module.id}
                      size={{ xs: 6, sm: 4, md: 3, lg: 3 }}
                    >
                      <Card
                        sx={{
                          height: '100%',
                          display: 'flex',
                          flexDirection: 'column',
                          cursor: 'pointer',
                          transition: 'all 0.2s ease-in-out',
                          backgroundColor: 'background.paper',
                          opacity: module.enabled ? 1 : 0.7,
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
                              color: module.enabled ? 'primary.main' : 'action.disabled',
                              transition: 'color 0.2s',
                            }}
                          />

                          {/* Module Name */}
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
                                color: module.enabled ? 'text.primary' : 'text.disabled',
                              }}
                            >
                              {module.name}
                            </Typography>

                            {/* Coming Soon Badge */}
                            {!module.enabled && (
                              <Chip
                                icon={<LockIcon sx={{ fontSize: '0.875rem !important' }} />}
                                label="Coming Soon"
                                size="small"
                                sx={{
                                  mt: 1,
                                  height: 20,
                                  fontSize: '0.7rem',
                                  fontWeight: 500,
                                  color: 'warning.main',
                                  borderColor: 'warning.main',
                                  '& .MuiChip-icon': {
                                    color: 'warning.main',
                                  },
                                }}
                                variant="outlined"
                              />
                            )}
                          </CardContent>
                        </CardActionArea>
                      </Card>
                    </Grid>
                  );
                })}
              </Grid>
            </Box>
          );
        })}
      </SwipeableViews>
    </Box>
  );
}
