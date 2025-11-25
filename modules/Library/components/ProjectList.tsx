'use client';

import * as React from 'react';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import IconButton from '@mui/material/IconButton';
import Chip from '@mui/material/Chip';
import Box from '@mui/material/Box';
import MicIcon from '@mui/icons-material/Mic';
import MovieIcon from '@mui/icons-material/Movie';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import { ProjectFile } from '../mockData';

interface ProjectListProps {
  files: ProjectFile[];
  onFileSelect: (file: ProjectFile) => void;
}

export default function ProjectList({ files, onFileSelect }: ProjectListProps) {
  return (
    <List sx={{ width: '100%', bgcolor: 'background.paper' }}>
      {files.map((file) => {
        const FileIcon = file.type === 'audio' ? MicIcon : MovieIcon;
        const isProcessing = file.status === 'processing';

        return (
          <ListItem
            key={file.id}
            disablePadding
            secondaryAction={
              <IconButton edge="end" aria-label="more options">
                <MoreVertIcon />
              </IconButton>
            }
          >
            <ListItemButton
              onClick={() => onFileSelect(file)}
              sx={{
                py: 2,
                '&:hover': {
                  bgcolor: 'action.hover',
                },
              }}
            >
              <ListItemIcon>
                <FileIcon
                  sx={{
                    fontSize: 40,
                    color: isProcessing ? 'text.disabled' : 'primary.main',
                  }}
                />
              </ListItemIcon>
              <ListItemText
                primary={
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    {file.filename}
                    {isProcessing && (
                      <Chip
                        label="Processing"
                        size="small"
                        color="warning"
                        sx={{ height: 20 }}
                      />
                    )}
                  </Box>
                }
                secondary={`${file.duration} • ${new Date(file.createdAt).toLocaleDateString()}`}
                primaryTypographyProps={{
                  fontWeight: 500,
                  noWrap: true,
                }}
                secondaryTypographyProps={{
                  variant: 'body2',
                  color: 'text.secondary',
                }}
              />
            </ListItemButton>
          </ListItem>
        );
      })}
    </List>
  );
}
