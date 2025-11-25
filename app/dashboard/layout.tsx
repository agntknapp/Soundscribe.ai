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
import { useMediaQuery, useTheme, useColorScheme } from '@mui/material';
import HomeIcon from '@mui/icons-material/Home';
import FolderIcon from '@mui/icons-material/Folder';
import VideoFileIcon from '@mui/icons-material/VideoFile';
import TranslateIcon from '@mui/icons-material/Translate';
import LightModeIcon from '@mui/icons-material/LightMode';
import DarkModeIcon from '@mui/icons-material/DarkMode';
import Sitemark from '@/modules/LandingPage/components/SitemarkIcon';
import { GlassIconButton } from '@/modules/Shared';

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
] as const;

const DRAWER_WIDTH = 260;

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname() || '';
  const theme = useTheme();
  const mdUp = useMediaQuery(theme.breakpoints.up('md'));
  const { mode, setMode } = useColorScheme();

  // Fallback for SSR when mode is undefined
  const resolvedMode = mode || 'light';

  const toggleTheme = () => {
    setMode?.(resolvedMode === 'dark' ? 'light' : 'dark');
  };

  // Desktop Layout
  if (mdUp) {
    return (
      <Box sx={{ display: 'flex', height: '100vh', userSelect: 'none' }}>
        {/* Permanent Left Drawer */}
        <Drawer
          variant="permanent"
          sx={{
            width: DRAWER_WIDTH,
            flexShrink: 0,
            '& .MuiDrawer-paper': {
              width: DRAWER_WIDTH,
              boxSizing: 'border-box',
              bgcolor: 'primary.dark', // Sitemark Dark Blue
              borderRight: 'none',
              display: 'flex',
              flexDirection: 'column',
            },
          }}
        >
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

          {/* Workspaces List */}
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

          {/* Theme Toggle - Desktop */}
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

  // Mobile Layout (iOS App Style)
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
      }}
    >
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
        <Sitemark />
        <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
          <GlassIconButton onClick={toggleTheme} size="small">
            {resolvedMode === 'dark' ? <LightModeIcon fontSize="small" /> : <DarkModeIcon fontSize="small" />}
          </GlassIconButton>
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
      </Box>

      {/* Main Content */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          overflow: 'auto',
          pt: 8, // Account for fixed header
          pb: 12, // Account for floating bottom tab bar
        }}
      >
        {children}
      </Box>

      {/* Glassmorphism Bottom Tab Bar */}
      <Box
        sx={{
          position: 'fixed',
          bottom: 20,
          left: 16,
          right: 16,
          zIndex: 1100,
          backdropFilter: 'blur(16px)',
          bgcolor: resolvedMode === 'dark'
            ? 'rgba(0, 0, 0, 0.6)'
            : 'rgba(255, 255, 255, 0.6)',
          border: '1px solid',
          borderColor: resolvedMode === 'dark'
            ? 'rgba(255, 255, 255, 0.1)'
            : 'rgba(255, 255, 255, 0.3)',
          borderRadius: 3,
          boxShadow: resolvedMode === 'dark'
            ? '0 8px 32px rgba(0, 0, 0, 0.4)'
            : '0 8px 32px rgba(0, 0, 0, 0.1)',
          py: 1,
          px: 2,
        }}
      >
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-around',
            alignItems: 'center',
          }}
        >
          {WORKFLOWS.map((workflow) => {
            const Icon = workflow.icon;
            const isActive = pathname.startsWith(workflow.href);

            return (
              <Box
                key={workflow.id}
                component={Link}
                href={workflow.href}
                sx={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: 0.5,
                  borderRadius: 2,
                  px: 2,
                  py: 1,
                  textDecoration: 'none',
                  color: isActive ? 'primary.main' : 'text.secondary',
                  bgcolor: isActive ? 'rgba(9, 89, 170, 0.1)' : 'transparent',
                  '&:hover': {
                    bgcolor: isActive
                      ? 'rgba(9, 89, 170, 0.15)'
                      : 'rgba(0, 0, 0, 0.04)',
                  },
                }}
              >
                <Icon fontSize="small" />
                <Box
                  component="span"
                  sx={{
                    fontSize: '0.625rem',
                    fontWeight: isActive ? 600 : 400,
                  }}
                >
                  {workflow.label}
                </Box>
              </Box>
            );
          })}
        </Box>
      </Box>
    </Box>
  );
}
