'use client';

import { useState, useEffect } from 'react';

export function useSidebarState() {
  // Default to open on larger screens
  const [isOpen, setIsOpen] = useState(true);

  useEffect(() => {
    const handleResize = () => {
      // Auto-collapse on mobile/tablet (< 1024px)
      // Auto-open on desktop (>= 1024px)
      if (window.innerWidth >= 1024) {
        setIsOpen(true);
      } else {
        setIsOpen(false);
      }
    };

    // Set initial state
    handleResize();

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return [isOpen, setIsOpen] as const;
}
