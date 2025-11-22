'use client';

import * as React from 'react';
import { useTheme } from 'next-themes';
import { Moon, Sun, Laptop } from 'lucide-react';
import { motion } from 'framer-motion';

const themes = [
  { name: 'light', icon: Sun, label: 'Light' },
  { name: 'dark', icon: Moon, label: 'Dark' },
  { name: 'midnight', icon: Laptop, label: 'Midnight' },
] as const;

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false);

  // Avoid hydration mismatch
  React.useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="inline-flex h-10 items-center rounded-full bg-muted p-1">
        <div className="h-8 w-24" />
      </div>
    );
  }

  return (
    <div className="inline-flex items-center gap-1 rounded-full bg-muted p-1 shadow-sm">
      {themes.map(({ name, icon: Icon, label }) => {
        const isActive = theme === name;

        return (
          <button
            key={name}
            onClick={() => setTheme(name)}
            className="relative z-10 flex h-8 items-center gap-1.5 rounded-full px-3 text-sm font-medium transition-colors"
            aria-label={`Switch to ${label} theme`}
          >
            {isActive && (
              <motion.div
                layoutId="theme-toggle-bg"
                className="absolute inset-0 rounded-full bg-primary"
                transition={{
                  type: 'spring',
                  stiffness: 500,
                  damping: 35,
                }}
              />
            )}
            <Icon
              className={`relative z-10 h-4 w-4 transition-colors ${
                isActive ? 'text-primary-foreground' : 'text-muted-foreground'
              }`}
            />
            <span
              className={`relative z-10 hidden sm:inline transition-colors ${
                isActive ? 'text-primary-foreground' : 'text-muted-foreground'
              }`}
            >
              {label}
            </span>
          </button>
        );
      })}
    </div>
  );
}
