'use client';

import * as React from 'react';
import { usePathname, useRouter } from 'next/navigation';
import Box from '@mui/material/Box';
import Drawer from '@mui/material/Drawer';
import Grid from '@mui/material/Grid';
import Card from '@mui/material/Card';
import CardActionArea from '@mui/material/CardActionArea';
import Typography from '@mui/material/Typography';
import Avatar from '@mui/material/Avatar';
import Divider from '@mui/material/Divider';
import IconButton from '@mui/material/IconButton';
import { useMediaQuery, useTheme, alpha } from '@mui/material';
import LightModeIcon from '@mui/icons-material/LightMode';
import DarkModeIcon from '@mui/icons-material/DarkMode';
import MenuIcon from '@mui/icons-material/Menu';
import HomeIcon from '@mui/icons-material/Home';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import Sitemark from '@/modules/LandingPage/components/SitemarkIcon';
import { GlassIconButton, SwipeHint } from '@/modules/Shared';
import { useThemeContext } from '@/modules/Workspace/theme/ThemeContext';
import { MODULES } from '@/modules/Workspace/module-registry';

const DRAWER_WIDTH = 320;

// Flat grid-style drawer content (Android/iOS style)
function DrawerContent({
  onNavigate,
  resolvedMode,
  toggleTheme,
}: {
  onNavigate?: () => void;
  resolvedMode: 'light' | 'dark' | 'system';
  toggleTheme: () => void;
}) {
  const router = useRouter();
  const modules = Object.values(MODULES).sort((a, b) => a.order - b.order);

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      {/* Logo */}
      <Box
        sx={{
          p: 3,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Sitemark />
      </Box>

      {/* Flat Grid of All Modules */}
      <Box
        sx={{
          flexGrow: 1,
          overflowY: 'auto',
          px: 2,
          pb: 2,
        }}
      >
        <Typography
          variant="overline"
          sx={{
            display: 'block',
            mb: 2,
            px: 1,
            color: 'text.secondary',
            fontWeight: 600,
          }}
        >
          All Modules
        </Typography>

        <Grid container spacing={1.5}>
          {modules.map((module) => {
            const Icon = module.icon;

            return (
              <Grid key={module.id} size={{ xs: 6 }}>
                <Card
                  sx={{
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    backgroundColor: (theme) =>
                      alpha(theme.palette.background.paper, 0.6),
                    backdropFilter: 'blur(8px)',
                    transition: 'all 0.2s ease-in-out',
                    '&:hover': {
                      transform: 'translateY(-2px)',
                      boxShadow: (theme) => theme.shadows[4],
                    },
                  }}
                >
                  <CardActionArea
                    onClick={() => {
                      router.push(module.route);
                      onNavigate?.();
                    }}
                    sx={{
                      flexGrow: 1,
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'center',
                      py: 2,
                      px: 1,
                    }}
                  >
                    <Icon
                      sx={{
                        fontSize: 32,
                        mb: 0.5,
                        color: 'primary.main',
                      }}
                    />
                    <Typography
                      variant="caption"
                      sx={{
                        textAlign: 'center',
                        fontWeight: 600,
                        fontSize: '0.7rem',
                        lineHeight: 1.2,
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        display: '-webkit-box',
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: 'vertical',
                      }}
                    >
                      {module.name}
                    </Typography>
                  </CardActionArea>
                </Card>
              </Grid>
            );
          })}
        </Grid>
      </Box>

      {/* Theme Toggle */}
      <Box sx={{ px: 2, pb: 2 }}>
        <Divider
          sx={{ mb: 2, borderColor: (theme) => alpha(theme.palette.divider, 0.1) }}
        />
        <Box sx={{ display: 'flex', justifyContent: 'center' }}>
          <GlassIconButton
            onClick={toggleTheme}
            sx={{
              color: (theme) => alpha(theme.palette.text.primary, 0.7),
              '&:hover': {
                color: (theme) => alpha(theme.palette.text.primary, 0.9),
              },
            }}
          >
            {resolvedMode === 'dark' ? <LightModeIcon /> : <DarkModeIcon />}
          </GlassIconButton>
        </Box>
      </Box>
    </Box>
  );
}

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname() || '';
  const theme = useTheme();
  const mdUp = useMediaQuery(theme.breakpoints.up('md'));
  const { mode, toggleColorMode } = useThemeContext();
  const [mobileDrawerOpen, setMobileDrawerOpen] = React.useState(false);
  const [navigationHistory, setNavigationHistory] = React.useState<string[]>([]);
  const [currentHistoryIndex, setCurrentHistoryIndex] = React.useState(0);

  const resolvedMode = mode || 'dark';

  // Track navigation history
  React.useEffect(() => {
    setNavigationHistory((prev) => {
      if (currentHistoryIndex === prev.length - 1) {
        return [...prev, pathname];
      }
      return [...prev.slice(0, currentHistoryIndex + 1), pathname];
    });
    setCurrentHistoryIndex((prev) => prev + 1);
  }, [pathname]);

  const canGoBack = currentHistoryIndex > 0;
  const canGoForward = currentHistoryIndex < navigationHistory.length - 1;

  const handleBack = () => {
    if (canGoBack) {
      const newIndex = currentHistoryIndex - 1;
      setCurrentHistoryIndex(newIndex);
      router.push(navigationHistory[newIndex]);
    }
  };

  const handleHome = () => {
    router.push('/dashboard/modules');
  };

  const handleForward = () => {
    if (canGoForward) {
      const newIndex = currentHistoryIndex + 1;
      setCurrentHistoryIndex(newIndex);
      router.push(navigationHistory[newIndex]);
    }
  };

  const toggleTheme = () => {
    toggleColorMode();
  };

  const handleMobileDrawerToggle = () => {
    setMobileDrawerOpen(!mobileDrawerOpen);
  };

  // Desktop Layout
  if (mdUp) {
    return (
      <Box sx={{ display: 'flex', height: '100vh', userSelect: 'none', position: 'relative' }}>
        {/* Permanent Left Drawer */}
        <Drawer
          variant="permanent"
          sx={{
            width: DRAWER_WIDTH,
            flexShrink: 0,
            '& .MuiDrawer-paper': {
              width: DRAWER_WIDTH,
              boxSizing: 'border-box',
              backgroundColor: (theme) => alpha(theme.palette.background.default, 0.6),
              backdropFilter: 'blur(16px)',
              borderRight: (theme) => `1px solid ${alpha(theme.palette.divider, 0.05)}`,
              display: 'flex',
              flexDirection: 'column',
            },
          }}
        >
          <DrawerContent
            resolvedMode={resolvedMode}
            toggleTheme={toggleTheme}
          />
        </Drawer>

        {/* Main Content */}
        <Box
          component="main"
          sx={{
            flexGrow: 1,
            bgcolor: 'background.default',
            overflow: 'auto',
          }}
        >
          {children}
        </Box>
      </Box>
    );
  }

  // Mobile Layout
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        height: '100dvh',
        paddingTop: 'env(safe-area-inset-top)',
        paddingBottom: 'env(safe-area-inset-bottom)',
        overflow: 'hidden',
        userSelect: 'none',
        position: 'relative',
      }}
    >
      {/* Mobile Drawer */}
      <Drawer
        variant="temporary"
        open={mobileDrawerOpen}
        onClose={handleMobileDrawerToggle}
        ModalProps={{
          keepMounted: true,
        }}
        sx={{
          display: { xs: 'block', md: 'none' },
          '& .MuiDrawer-paper': {
            width: DRAWER_WIDTH,
            boxSizing: 'border-box',
            backgroundColor: (theme) => alpha(theme.palette.background.default, 0.6),
            backdropFilter: 'blur(16px)',
            borderRight: (theme) => `1px solid ${alpha(theme.palette.divider, 0.05)}`,
            display: 'flex',
            flexDirection: 'column',
          },
        }}
      >
        <DrawerContent
          resolvedMode={resolvedMode}
          toggleTheme={toggleTheme}
          onNavigate={handleMobileDrawerToggle}
        />
      </Drawer>

      {/* Glassmorphism Top Bar */}
      <Box
        sx={{
          position: 'fixed',
          top: 'env(safe-area-inset-top)',
          left: 0,
          right: 0,
          zIndex: 1100,
          backdropFilter: 'blur(16px)',
          bgcolor: (theme) => alpha(theme.palette.background.default, 0.6),
          borderBottom: '1px solid',
          borderColor: (theme) => alpha(theme.palette.divider, 0.1),
          px: 2,
          py: 1.5,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        {/* Left: Hamburger Menu */}
        <IconButton
          onClick={handleMobileDrawerToggle}
          sx={{
            color: 'text.primary',
          }}
        >
          <MenuIcon />
        </IconButton>

        {/* Center: Logo */}
        <Sitemark />

        {/* Right: Avatar */}
        <Avatar
          sx={{
            width: 32,
            height: 32,
            bgcolor: 'primary.main',
          }}
        >
          U
        </Avatar>
      </Box>

      {/* Main Content */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          overflow: 'auto',
          pt: 8,
          pb: 10,
          position: 'relative',
        }}
      >
        {children}

        {/* Ghost Chevron - Swipe Hint */}
        <SwipeHint visible={true} top="40%" />
      </Box>

      {/* Bottom Navigation */}
      <Box
        component="nav"
        aria-label="Mobile navigation controls"
        sx={{
          position: 'fixed',
          bottom: 0,
          left: 0,
          right: 0,
          zIndex: 1000,
          display: { xs: 'flex', md: 'none' },
          backgroundColor: (theme) => alpha(theme.palette.background.default, 0.95),
          backdropFilter: 'blur(16px)',
          borderTop: '1px solid',
          borderColor: (theme) => alpha(theme.palette.divider, 0.1),
          paddingBottom: 'env(safe-area-inset-bottom)',
          justifyContent: 'center',
          alignItems: 'center',
          gap: 1,
          p: 1.5,
        }}
      >
        {/* Back Button */}
        <IconButton
          onClick={handleBack}
          disabled={!canGoBack}
          size="large"
          aria-label="Go back"
          sx={{
            color: canGoBack ? 'text.primary' : 'action.disabled',
            '&:hover': {
              backgroundColor: 'action.hover',
            },
          }}
        >
          <ChevronLeftIcon />
        </IconButton>

        {/* Home Button */}
        <IconButton
          onClick={handleHome}
          size="large"
          aria-label="Go to home modules page"
          sx={{
            color: 'primary.main',
            flex: 1,
            '&:hover': {
              backgroundColor: 'action.hover',
            },
          }}
        >
          <HomeIcon />
        </IconButton>

        {/* Forward Button */}
        <IconButton
          onClick={handleForward}
          disabled={!canGoForward}
          size="large"
          aria-label="Go forward"
          sx={{
            color: canGoForward ? 'text.primary' : 'action.disabled',
            '&:hover': {
              backgroundColor: 'action.hover',
            },
          }}
        >
          <ChevronRightIcon />
        </IconButton>
      </Box>
    </Box>
  );
}
