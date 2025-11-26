'use client';
import * as React from 'react';
import WorkspaceTheme from '@/modules/Workspace/theme/WorkspaceTheme';
import { ThemeContext } from '@/modules/Workspace/theme/ThemeContext';

function WorkspaceThemeWrapper({
  children,
  mode,
}: {
  children: React.ReactNode;
  mode: 'light' | 'dark';
}) {
  return (
    <WorkspaceTheme mode={mode}>
      {children}
    </WorkspaceTheme>
  );
}

export default function WorkspaceLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [mounted, setMounted] = React.useState(false);
  const [mode, setMode] = React.useState<'light' | 'dark'>('dark');

  // Initialize from localStorage on mount
  React.useEffect(() => {
    setMounted(true);
    const savedMode = localStorage.getItem('themeMode') as 'light' | 'dark' | null;
    if (savedMode) {
      setMode(savedMode);
    }
  }, []);

  const toggleColorMode = React.useCallback(() => {
    setMode((prevMode) => {
      const newMode = prevMode === 'dark' ? 'light' : 'dark';
      localStorage.setItem('themeMode', newMode);
      return newMode;
    });
  }, []);

  // Avoid hydration mismatch by not rendering until mounted
  if (!mounted) {
    return <div />;
  }

  const themeContextValue = {
    mode,
    toggleColorMode,
  };

  return (
    <ThemeContext.Provider value={themeContextValue}>
      <WorkspaceThemeWrapper mode={mode}>
        {children}
      </WorkspaceThemeWrapper>
    </ThemeContext.Provider>
  );
}
