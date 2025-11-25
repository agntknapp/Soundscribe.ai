'use client';

import * as React from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import Box from '@mui/material/Box';
import Drawer from '@mui/material/Drawer';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import Avatar from '@mui/material/Avatar';
import Divider from '@mui/material/Divider';
import IconButton from '@mui/material/IconButton';
import { useMediaQuery, useTheme } from '@mui/material';
import HomeIcon from '@mui/icons-material/Home';
import FolderIcon from '@mui/icons-material/Folder';
import VideoFileIcon from '@mui/icons-material/VideoFile';
import TranslateIcon from '@mui/icons-material/Translate';
import AnalyticsIcon from '@mui/icons-material/Analytics';
import SettingsIcon from '@mui/icons-material/Settings';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import ExtensionIcon from '@mui/icons-material/Extension';
import LightModeIcon from '@mui/icons-material/LightMode';
import DarkModeIcon from '@mui/icons-material/DarkMode';
import MenuIcon from '@mui/icons-material/Menu';
import AppsIcon from '@mui/icons-material/Apps';
import BottomNavigation from '@mui/material/BottomNavigation';
import BottomNavigationAction from '@mui/material/BottomNavigationAction';
import Sitemark from '@/modules/LandingPage/components/SitemarkIcon';
import { GlassIconButton, MiniPlayer, SwipeHint } from '@/modules/Shared';
import { useThemeContext } from '@/modules/shared-theme/ThemeContext';
import { useRouter } from 'next/navigation';

// Workflow configuration
const WORKFLOWS = [
  {
    id: 'overview',
    label: 'Overview',
    icon: HomeIcon,
    href: '/dashboard/overview',
  },
  {
    id: 'library',
    label: 'Library',
    icon: FolderIcon,
    href: '/dashboard/library',
  },
  {
    id: 'creator',
    label: 'Creator',
    icon: VideoFileIcon,
    href: '/dashboard/creator',
  },
  {
    id: 'language',
    label: 'Language',
    icon: TranslateIcon,
    href: '/dashboard/language',
  },
  {
    id: 'templates',
    label: 'Templates',
    icon: ContentCopyIcon,
    href: '/dashboard/templates',
  },
  {
    id: 'analytics',
    label: 'Analytics',
    icon: AnalyticsIcon,
    href: '/dashboard/analytics',
  },
  {
    id: 'settings',
    label: 'Settings',
    icon: SettingsIcon,
    href: '/dashboard/settings',
  },
  {
    id: 'integrations',
    label: 'Integrations',
    icon: ExtensionIcon,
    href: '/dashboard/integrations',
  },
] as const;

const DRAWER_WIDTH = 260;

// Shared Sidebar Content Component
function SidebarContent({
  pathname,
  resolvedMode,
  toggleTheme,
  onNavigate,
}: {
  pathname: string;
  resolvedMode: 'light' | 'dark' | 'system';
  toggleTheme: () => void;
  onNavigate?: () => void;
}) {
  return (
    <>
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

      {/* Navigation List */}
      <List sx={{ px: 2, flexGrow: 1 }}>
        {WORKFLOWS.map((workflow) => {
          const Icon = workflow.icon;
          const isActive = pathname.startsWith(workflow.href);

          return (
            <ListItem key={workflow.id} disablePadding sx={{ mb: 1 }}>
              <ListItemButton
                component={Link}
                href={workflow.href}
                selected={isActive}
                onClick={onNavigate}
                sx={{
                  borderRadius: 2,
                  color: 'rgba(255, 255, 255, 0.7)',
                  '&:hover': {
                    bgcolor: 'rgba(255, 255, 255, 0.08)',
                    color: 'rgba(255, 255, 255, 0.9)',
                  },
                  '&.Mui-selected': {
                    bgcolor: 'rgba(255, 255, 255, 0.15)',
                    color: '#fff',
                    '&:hover': {
                      bgcolor: 'rgba(255, 255, 255, 0.2)',
                    },
                  },
                }}
              >
                <ListItemIcon
                  sx={{
                    color: 'inherit',
                    minWidth: 40,
                  }}
                >
                  <Icon />
                </ListItemIcon>
                <ListItemText
                  primary={workflow.label}
                  primaryTypographyProps={{
                    fontWeight: isActive ? 600 : 400,
                  }}
                />
              </ListItemButton>
            </ListItem>
          );
        })}
      </List>

      {/* Theme Toggle */}
      <Box sx={{ px: 2, pb: 2 }}>
        <Divider sx={{ mb: 2, borderColor: 'rgba(255, 255, 255, 0.1)' }} />
        <Box sx={{ display: 'flex', justifyContent: 'center' }}>
          <GlassIconButton
            onClick={toggleTheme}
            sx={{
              color: 'rgba(255, 255, 255, 0.7)',
              '&:hover': {
                color: 'rgba(255, 255, 255, 0.9)',
              },
            }}
          >
            {resolvedMode === 'dark' ? <LightModeIcon /> : <DarkModeIcon />}
          </GlassIconButton>
        </Box>
      </Box>
    </>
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

  // Fallback for SSR when mode is undefined
  const resolvedMode = mode || 'dark';

  // Determine active bottom nav tab based on pathname
  const getActiveBottomNavTab = () => {
    if (pathname.includes('/modules')) return 'apps';
    if (pathname.includes('/library')) return 'library';
    if (pathname.includes('/creator')) return 'creator';
    return 'home'; // Default to home/overview
  };

  const toggleTheme = () => {
    toggleColorMode();
  };

  const handleMobileDrawerToggle = () => {
    setMobileDrawerOpen(!mobileDrawerOpen);
  };

  const handleBottomNavChange = (newValue: string) => {
    switch (newValue) {
      case 'home':
        router.push('/dashboard/overview');
        break;
      case 'library':
        router.push('/dashboard/library');
        break;
      case 'creator':
        router.push('/dashboard/creator');
        break;
      case 'apps':
        router.push('/dashboard/modules');
        break;
      default:
        router.push('/dashboard/overview');
    }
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
              backgroundColor: 'rgba(9, 9, 11, 0.6)', // Glass effect
              backdropFilter: 'blur(16px)',
              borderRight: '1px solid rgba(255, 255, 255, 0.05)',
              display: 'flex',
              flexDirection: 'column',
            },
          }}
        >
          <SidebarContent
            pathname={pathname}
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

        {/* Floating MiniPlayer */}
        <MiniPlayer />
      </Box>
    );
  }

  // Mobile Layout - Sidebar Only (No Bottom Tabs)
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
          keepMounted: true, // Better mobile performance
        }}
        sx={{
          display: { xs: 'block', md: 'none' },
          '& .MuiDrawer-paper': {
            width: DRAWER_WIDTH,
            boxSizing: 'border-box',
            backgroundColor: 'rgba(9, 9, 11, 0.6)', // Glass effect
            backdropFilter: 'blur(16px)',
            borderRight: '1px solid rgba(255, 255, 255, 0.05)',
            display: 'flex',
            flexDirection: 'column',
          },
        }}
      >
        <SidebarContent
          pathname={pathname}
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
          bgcolor: resolvedMode === 'dark'
            ? 'rgba(0, 0, 0, 0.6)'
            : 'rgba(255, 255, 255, 0.6)',
          borderBottom: '1px solid',
          borderColor: resolvedMode === 'dark'
            ? 'rgba(255, 255, 255, 0.1)'
            : 'rgba(0, 0, 0, 0.1)',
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

      {/* Main Content - Extends to Bottom */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          overflow: 'auto',
          pt: 8, // Account for fixed header
          pb: 16, // Account for BottomNavigation + floating mini-player
          position: 'relative',
        }}
      >
        {children}

        {/* Ghost Chevron - Swipe Hint */}
        <SwipeHint visible={true} top="40%" />
      </Box>

      {/* Bottom Navigation (Mobile Only) */}
      <BottomNavigation
        value={getActiveBottomNavTab()}
        onChange={(event, newValue) => handleBottomNavChange(newValue)}
        sx={{
          position: 'fixed',
          bottom: 0,
          left: 0,
          right: 0,
          zIndex: 1000,
          display: { xs: 'flex', md: 'none' },
          backgroundColor: resolvedMode === 'dark'
            ? 'rgba(9, 9, 11, 0.95)'
            : 'rgba(255, 255, 255, 0.95)',
          backdropFilter: 'blur(16px)',
          borderTop: '1px solid',
          borderColor: resolvedMode === 'dark'
            ? 'rgba(255, 255, 255, 0.1)'
            : 'rgba(0, 0, 0, 0.1)',
          paddingBottom: 'env(safe-area-inset-bottom)',
        }}
      >
        <BottomNavigationAction
          label="Home"
          value="home"
          icon={<HomeIcon />}
        />
        <BottomNavigationAction
          label="Library"
          value="library"
          icon={<FolderIcon />}
        />
        <BottomNavigationAction
          label="Creator"
          value="creator"
          icon={<VideoFileIcon />}
        />
        <BottomNavigationAction
          label="Apps"
          value="apps"
          icon={<AppsIcon />}
        />
      </BottomNavigation>

      {/* Floating MiniPlayer */}
      <MiniPlayer />
    </Box>
  );
}
