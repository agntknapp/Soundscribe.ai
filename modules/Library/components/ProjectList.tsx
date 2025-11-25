'use client';

import * as React from 'react';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemAvatar from '@mui/material/ListItemAvatar';
import ListItemText from '@mui/material/ListItemText';
import Avatar from '@mui/material/Avatar';
import Chip from '@mui/material/Chip';
import CircularProgress from '@mui/material/CircularProgress';
import Paper from '@mui/material/Paper';
import Box from '@mui/material/Box';
import MicIcon from '@mui/icons-material/Mic';
import MovieIcon from '@mui/icons-material/Movie';
import { ProjectFile } from '../mockData';

interface ProjectListProps {
  files: ProjectFile[];
  onFileSelect: (file: ProjectFile) => void;
}

export default function ProjectList({ files, onFileSelect }: ProjectListProps) {
  const getStatusElement = (file: ProjectFile) => {
    switch (file.status) {
      case 'ready':
        return (
          <Chip
            label="Ready"
            color="success"
            size="small"
            sx={{ fontWeight: 500 }}
          />
        );
      case 'draft':
        return (
          <Chip
            label="Draft"
            color="warning"
            size="small"
            sx={{ fontWeight: 500 }}
          />
        );
      case 'processing':
        return (
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <CircularProgress
              variant="determinate"
              value={file.progress || 0}
              size={24}
              thickness={5}
            />
            <Chip
              label={`${file.progress || 0}%`}
              size="small"
              sx={{ fontWeight: 500 }}
            />
          </Box>
        );
      default:
        return null;
    }
  };

  return (
    <List sx={{ width: '100%', p: 0 }}>
      {files.map((file) => {
        const FileIcon = file.type === 'audio' ? MicIcon : MovieIcon;

        return (
          <Paper
            key={file.id}
            elevation={1}
            sx={{
              mb: 1,
              overflow: 'hidden',
              '&:last-child': { mb: 0 },
            }}
          >
            <ListItem disablePadding>
              <ListItemButton
                onClick={() => onFileSelect(file)}
                sx={{
                  py: 2,
                  px: 2,
                }}
              >
                <ListItemAvatar>
                  <Avatar
                    sx={{
                      bgcolor: file.type === 'audio' ? 'primary.main' : 'secondary.main',
                      width: 48,
                      height: 48,
                    }}
                  >
                    <FileIcon />
                  </Avatar>
                </ListItemAvatar>
                <ListItemText
                  primary={file.filename}
                  secondary={`${file.duration} • ${file.createdAt}`}
                  primaryTypographyProps={{
                    fontWeight: 500,
                    noWrap: true,
                  }}
                  secondaryTypographyProps={{
                    variant: 'body2',
                    color: 'text.secondary',
                  }}
                  sx={{ mr: 2 }}
                />
                {getStatusElement(file)}
              </ListItemButton>
            </ListItem>
          </Paper>
        );
      })}
    </List>
  );
}
