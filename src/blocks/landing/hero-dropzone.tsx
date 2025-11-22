'use client';

import * as React from 'react';
import { useDropzone } from 'react-dropzone';
import { motion } from 'framer-motion';
import { Upload, FileAudio } from 'lucide-react';

interface HeroDropzoneProps {
  onFileSelect?: (file: File) => void;
  requireAuth?: boolean;
  redirectToAuth?: () => void;
}

export function HeroDropzone({
  onFileSelect,
  requireAuth = true,
  redirectToAuth,
}: HeroDropzoneProps) {
  const [isHovering, setIsHovering] = React.useState(false);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    accept: {
      'audio/*': ['.mp3', '.wav', '.m4a', '.flac', '.ogg'],
      'video/*': ['.mp4', '.mov', '.avi', '.mkv'],
    },
    maxFiles: 1,
    onDrop: (acceptedFiles) => {
      if (acceptedFiles.length > 0) {
        const file = acceptedFiles[0];
        if (requireAuth && redirectToAuth) {
          redirectToAuth();
        } else if (onFileSelect) {
          onFileSelect(file);
        }
      }
    },
  });

  return (
    <div
      {...getRootProps()}
      className="relative cursor-pointer"
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
      style={{
        transform: isDragActive ? 'scale(1.02)' : 'scale(1)',
        transition: 'transform 0.2s ease-out',
      }}
    >
      <input {...getInputProps()} />

      {/* Breathing border animation */}
      <motion.div
        className="absolute inset-0 rounded-2xl"
        style={{
          background: `linear-gradient(135deg, hsl(var(--primary)), hsl(var(--accent)))`,
          padding: '2px',
        }}
        animate={{
          opacity: isDragActive ? 1 : isHovering ? 0.8 : 0.5,
          boxShadow: isDragActive
            ? '0 0 40px hsl(var(--primary) / 0.6)'
            : isHovering
            ? '0 0 20px hsl(var(--primary) / 0.3)'
            : '0 0 0px hsl(var(--primary) / 0)',
        }}
        transition={{
          duration: 2,
          repeat: isDragActive ? 0 : Infinity,
          repeatType: 'reverse',
        }}
      >
        <div className="h-full w-full rounded-2xl bg-card" />
      </motion.div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center gap-6 p-12 sm:p-16 lg:p-24">
        <motion.div
          animate={{
            y: isDragActive ? -8 : 0,
          }}
          transition={{
            type: 'spring',
            stiffness: 300,
            damping: 20,
          }}
        >
          {isDragActive ? (
            <FileAudio className="h-16 w-16 text-primary" strokeWidth={1.5} />
          ) : (
            <Upload className="h-16 w-16 text-primary" strokeWidth={1.5} />
          )}
        </motion.div>

        <div className="text-center">
          <h3 className="mb-2 text-2xl font-bold text-foreground sm:text-3xl">
            {isDragActive ? 'Drop your file here' : 'Upload your audio or video'}
          </h3>
          <p className="text-muted-foreground">
            {isDragActive
              ? 'Release to start transcription'
              : 'Drag and drop or click to browse'}
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2 text-xs text-muted-foreground">
          <span className="rounded-full bg-muted px-3 py-1">MP3</span>
          <span className="rounded-full bg-muted px-3 py-1">WAV</span>
          <span className="rounded-full bg-muted px-3 py-1">M4A</span>
          <span className="rounded-full bg-muted px-3 py-1">MP4</span>
          <span className="rounded-full bg-muted px-3 py-1">More...</span>
        </div>
      </div>
    </div>
  );
}
