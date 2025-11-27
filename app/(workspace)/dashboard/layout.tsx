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
import { useMediaQuery, useTheme, alpha } from '@mui/material';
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
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import WorkspaceLogo from '@/modules/Workspace/components/WorkspaceLogo';
import { useThemeContext } from '@/modules/Workspace/theme/ThemeContext';
import { useRouter } from 'next/navigation';
import { IconButton as MuiIconButton, IconButtonProps, styled } from '@mui/material';

// Inline Shared Components (self-contained, no external dependencies)

// GlassIconButton - Glassmorphism button with haptic feedback
const GlassStyled = styled(MuiIconButton)(({ theme }) => ({
  backgroundColor: theme.palette.mode === 'dark'
    ? 'rgba(255, 255, 255, 0.05)'
    : 'rgba(255, 255, 255, 0.4)',
  backdropFilter: 'blur(16px)',
  WebkitBackdropFilter: 'blur(16px)',
  border: '1px solid',
  borderColor: theme.palette.mode === 'dark'
    ? 'rgba(255, 255, 255, 0.1)'
    : 'rgba(255, 255, 255, 0.3)',
  color: theme.palette.text.primary,
  transition: 'all 0.1s ease-out',
  '&:active': {
    transform: 'scale(0.92)',
    backgroundColor: theme.palette.mode === 'dark'
      ? 'rgba(255, 255, 255, 0.1)'
      : 'rgba(255, 255, 255, 0.6)',
  },
}));

const GlassIconButton = (props: IconButtonProps) => {
  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (typeof navigator !== 'undefined' && navigator.vibrate) {
      navigator.vibrate(10);
    }
    if (props.onClick) props.onClick(e);
  };
  return <GlassStyled {...props} onClick={handleClick} />;
};

// SwipeHint - Visual hint for swipeable content
interface SwipeHintProps {
  visible?: boolean;
  top?: string;
}

function SwipeHint({ visible = true, top = '50%' }: SwipeHintProps) {
  if (!visible) return null;
  return (
    <Box
      sx={{
        position: 'absolute',
        right: 8,
        top,
        transform: 'translateY(-50%)',
        zIndex: 1000,
        pointerEvents: 'none',
        '@keyframes pulse': {
          '0%, 100%': { opacity: 0.3, transform: 'translateX(0px)' },
          '50%': { opacity: 0.6, transform: 'translateX(-4px)' },
        },
        animation: 'pulse 2s ease-in-out infinite',
      }}
    >
      <ChevronRightIcon
        sx={{
          fontSize: 48,
          color: 'white',
          opacity: 0.3,
          filter: 'drop-shadow(0 0 8px white)',
        }}
      />
    </Box>
  );
}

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
        <WorkspaceLogo />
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
                  color: (theme) => alpha(theme.palette.text.primary, 0.7),
                  '&:hover': {
                    bgcolor: (theme) => alpha(theme.palette.text.primary, 0.08),
                    color: (theme) => alpha(theme.palette.text.primary, 0.9),
                  },
                  '&.Mui-selected': {
                    bgcolor: (theme) => alpha(theme.palette.primary.main, 0.15),
                    color: 'text.primary',
                    '&:hover': {
                      bgcolor: (theme) => alpha(theme.palette.primary.main, 0.2),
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
        <Divider sx={{ mb: 2, borderColor: (theme) => alpha(theme.palette.divider, 0.1) }} />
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
  const [navigationHistory, setNavigationHistory] = React.useState<string[]>([]);
  const [currentHistoryIndex, setCurrentHistoryIndex] = React.useState(0);

  // Fallback for SSR when mode is undefined
  const resolvedMode = mode || 'dark';

  // Track navigation history
  React.useEffect(() => {
    setNavigationHistory((prev) => {
      // If we're at the end of history, add the new path
      if (currentHistoryIndex === prev.length - 1) {
        return [...prev, pathname];
      }
      // If we've gone back and navigated to a new path, replace future history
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
              backgroundColor: (theme) => alpha(theme.palette.background.default, 0.6), // Glass effect
              backdropFilter: 'blur(16px)',
              borderRight: (theme) => `1px solid ${alpha(theme.palette.divider, 0.05)}`,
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
            backgroundColor: (theme) => alpha(theme.palette.background.default, 0.6), // Glass effect
            backdropFilter: 'blur(16px)',
            borderRight: (theme) => `1px solid ${alpha(theme.palette.divider, 0.05)}`,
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
        <WorkspaceLogo />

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
          pb: 10, // Account for browser-like navigation
          position: 'relative',
        }}
      >
        {children}

        {/* Ghost Chevron - Swipe Hint */}
        <SwipeHint visible={true} top="40%" />
      </Box>

      {/* Bottom Navigation - Browser-like Navigation (Mobile Only) */}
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
        {/* Back Button (Chevron) */}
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

        {/* Forward Button (Chevron) */}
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
