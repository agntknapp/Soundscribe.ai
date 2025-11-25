'use client';

import * as React from 'react';
import { useState } from 'react';
import Box from '@mui/material/Box';
import Fab from '@mui/material/Fab';
import AddIcon from '@mui/icons-material/Add';
import BentoHeader from './components/BentoHeader';
import ProjectList from './components/ProjectList';
import FileActionDrawer from './components/FileActionDrawer';
import { mockFiles, ProjectFile } from './mockData';

export default function LibraryModule() {
  const [selectedFile, setSelectedFile] = useState<ProjectFile | null>(null);
  const [selectedCategory, setSelectedCategory] = useState('all');

  const handleFileSelect = (file: ProjectFile) => {
    setSelectedFile(file);
  };

  const handleCloseDrawer = () => {
    setSelectedFile(null);
  };

  const handleUploadNew = () => {
    console.log('Opening upload dialog...');
  };

  const handleCategoryChange = (categoryId: string) => {
    setSelectedCategory(categoryId);
    console.log('Category changed to:', categoryId);
  };

  return (
    <Box
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
      }}
    >
      {/* Bento Header with Carousel Tabs */}
      <BentoHeader
        selectedCategory={selectedCategory}
        onCategoryChange={handleCategoryChange}
        projectCount={mockFiles.length}
      />

      {/* Scrollable List Container */}
      <Box
        sx={{
          flexGrow: 1,
          overflowY: 'auto',
          px: 3,
          pb: 3,
        }}
      >
        <ProjectList files={mockFiles} onFileSelect={handleFileSelect} />
      </Box>

      {/* Floating Action Button */}
      <Fab
        color="primary"
        aria-label="upload new"
        onClick={handleUploadNew}
        sx={{
          position: 'fixed',
          bottom: { xs: 96, md: 32 }, // Account for mobile bottom nav
          right: 32,
        }}
      >
        <AddIcon />
      </Fab>

      {/* File Action Drawer */}
      <FileActionDrawer
        file={selectedFile}
        open={!!selectedFile}
        onClose={handleCloseDrawer}
      />
    </Box>
  );
}
