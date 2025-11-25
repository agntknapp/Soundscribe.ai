'use client';

import * as React from 'react';
import { useState } from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Fab from '@mui/material/Fab';
import AddIcon from '@mui/icons-material/Add';
import ProjectList from './components/ProjectList';
import FileActionSheet from './components/FileActionSheet';
import { mockFiles, ProjectFile } from './mockData';

export default function LibraryModule() {
  const [selectedFile, setSelectedFile] = useState<ProjectFile | null>(null);

  const handleFileSelect = (file: ProjectFile) => {
    setSelectedFile(file);
  };

  const handleCloseSheet = () => {
    setSelectedFile(null);
  };

  const handleUploadNew = () => {
    console.log('Opening upload dialog...');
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
      {/* Header */}
      <Box sx={{ p: 3, pb: 2 }}>
        <Typography variant="h4" gutterBottom>
          Library
        </Typography>
        <Typography variant="body2" color="text.secondary">
          {mockFiles.length} files • Smart Playlist
        </Typography>
      </Box>

      {/* Scrollable List */}
      <Box
        sx={{
          flexGrow: 1,
          overflow: 'auto',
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

      {/* File Action Sheet */}
      <FileActionSheet
        file={selectedFile}
        open={!!selectedFile}
        onClose={handleCloseSheet}
      />
    </Box>
  );
}
