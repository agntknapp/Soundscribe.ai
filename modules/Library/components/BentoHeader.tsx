'use client';

import * as React from 'react';
import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Typography from '@mui/material/Typography';

interface Category {
  id: string;
  label: string;
}

const CATEGORIES: Category[] = [
  { id: 'all', label: 'All Projects' },
  { id: 'recent', label: 'Recent' },
  { id: 'audio', label: 'Audio' },
  { id: 'video', label: 'Video' },
  { id: 'transcripts', label: 'Transcripts' },
  { id: 'dubbed', label: 'Dubbed' },
  { id: 'translated', label: 'Translated' },
  { id: 'archived', label: 'Archived' },
];

interface BentoHeaderProps {
  selectedCategory?: string;
  onCategoryChange?: (categoryId: string) => void;
  projectCount?: number;
}

export default function BentoHeader({
  selectedCategory = 'all',
  onCategoryChange,
  projectCount = 0,
}: BentoHeaderProps) {
  return (
    <Box sx={{ flexShrink: 0 }}>
      {/* Title & Count */}
      <Box sx={{ px: 3, pt: 3, pb: 2 }}>
        <Typography variant="h4" gutterBottom>
          Library
        </Typography>
        <Typography variant="body2" color="text.secondary">
          {projectCount} projects • Your Home Base
        </Typography>
      </Box>

      {/* Carousel Tabs Filter */}
      <Box
        sx={{
          position: 'relative',
          px: 3,
          pb: 2,
        }}
      >
        {/* Scrollable Container */}
        <Box
          sx={{
            display: 'flex',
            overflowX: 'auto',
            gap: 1.5,
            pb: 1,
            // Scroll Physics
            scrollSnapType: 'x mandatory',
            WebkitOverflowScrolling: 'touch',
            // Hide scrollbar but keep functionality
            '&::-webkit-scrollbar': {
              display: 'none',
            },
            scrollbarWidth: 'none',
            // Fade Mask on the right edge
            maskImage: 'linear-gradient(to right, black 80%, transparent 100%)',
            WebkitMaskImage: 'linear-gradient(to right, black 80%, transparent 100%)',
          }}
        >
          {CATEGORIES.map((category) => (
            <Chip
              key={category.id}
              label={category.label}
              variant={selectedCategory === category.id ? 'filled' : 'outlined'}
              onClick={() => onCategoryChange?.(category.id)}
              sx={{
                // Snap alignment
                scrollSnapAlign: 'start',
                // Prevent shrinking
                flexShrink: 0,
                // Glass effect for selected
                ...(selectedCategory === category.id
                  ? {
                      backgroundColor: 'rgba(144, 202, 249, 0.15)',
                      borderColor: 'rgba(144, 202, 249, 0.3)',
                      backdropFilter: 'blur(8px)',
                      color: '#90CAF9',
                      fontWeight: 600,
                    }
                  : {
                      backgroundColor: 'rgba(255, 255, 255, 0.05)',
                      borderColor: 'rgba(255, 255, 255, 0.1)',
                      color: 'rgba(255, 255, 255, 0.7)',
                      '&:hover': {
                        backgroundColor: 'rgba(255, 255, 255, 0.08)',
                        borderColor: 'rgba(255, 255, 255, 0.15)',
                        color: 'rgba(255, 255, 255, 0.9)',
                      },
                    }),
                // Smooth transitions
                transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
              }}
            />
          ))}
        </Box>
      </Box>
    </Box>
  );
}
