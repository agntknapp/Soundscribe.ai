/**
 * LibrarySidebar Component - Shows user's transcription files
 * Features:
 * - File upload dropzone
 * - List of transcription jobs
 * - Real-time status updates
 */

import { useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { Upload, File, Clock, CheckCircle, XCircle, Loader2 } from 'lucide-react';
import { Card } from '@/frontend/components/ui/card';
import { Button } from '@/frontend/components/ui/button';
import { ScrollArea } from '@/frontend/components/ui/scroll-area';
import type { TranscriptionFile } from '@/hooks/use-transcriptions';

interface LibrarySidebarProps {
  files: TranscriptionFile[];
  activeFile: TranscriptionFile | null;
  onSelectFile: (file: TranscriptionFile) => void;
  onUpload: (files: File[]) => void;
  isUploading?: boolean;
}

const getStatusIcon = (status: string) => {
  switch (status) {
    case 'completed':
      return <CheckCircle className="w-4 h-4 text-green-500" />;
    case 'processing':
      return <Loader2 className="w-4 h-4 text-blue-500 animate-spin" />;
    case 'failed':
      return <XCircle className="w-4 h-4 text-red-500" />;
    default:
      return <Clock className="w-4 h-4 text-yellow-500" />;
  }
};

const formatFileSize = (bytes: number) => {
  if (bytes === 0) return '0 B';
  const k = 1024;
  const sizes = ['B', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return `${(bytes / Math.pow(k, i)).toFixed(1)} ${sizes[i]}`;
};

const formatDuration = (seconds?: number) => {
  if (!seconds) return '--:--';
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
};

export function LibrarySidebar({
  files,
  activeFile,
  onSelectFile,
  onUpload,
  isUploading = false,
}: LibrarySidebarProps) {
  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      onUpload(acceptedFiles);
    },
    [onUpload]
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'audio/mpeg': ['.mp3'],
      'audio/wav': ['.wav'],
      'audio/m4a': ['.m4a'],
      'video/mp4': ['.mp4'],
      'video/quicktime': ['.mov'],
      'video/x-msvideo': ['.avi'],
    },
    disabled: isUploading,
  });

  return (
    <div className="w-80 border-r bg-muted/10 flex flex-col h-screen">
      {/* Header */}
      <div className="p-4 border-b">
        <h2 className="text-lg font-semibold">Library</h2>
        <p className="text-sm text-muted-foreground">{files.length} files</p>
      </div>

      {/* Upload Zone */}
      <div className="p-4">
        <Card
          {...getRootProps()}
          className={`border-2 border-dashed cursor-pointer transition-colors ${
            isDragActive
              ? 'border-primary bg-primary/5'
              : 'border-muted-foreground/25 hover:border-primary/50'
          } ${isUploading ? 'opacity-50 cursor-not-allowed' : ''}`}
        >
          <input {...getInputProps()} />
          <div className="p-6 flex flex-col items-center gap-2">
            <Upload className={`w-8 h-8 ${isDragActive ? 'text-primary' : 'text-muted-foreground'}`} />
            <div className="text-center">
              <p className="text-sm font-medium">
                {isUploading ? 'Uploading...' : isDragActive ? 'Drop here' : 'Upload files'}
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                Audio or video
              </p>
            </div>
          </div>
        </Card>
      </div>

      {/* File List */}
      <ScrollArea className="flex-1">
        <div className="p-2 space-y-1">
          {files.length === 0 ? (
            <div className="p-8 text-center text-muted-foreground">
              <File className="w-12 h-12 mx-auto mb-3 opacity-50" />
              <p className="text-sm">No files yet</p>
              <p className="text-xs mt-1">Upload your first file to get started</p>
            </div>
          ) : (
            files.map((file) => (
              <button
                key={file.id}
                onClick={() => onSelectFile(file)}
                className={`w-full p-3 rounded-lg text-left transition-colors ${
                  activeFile?.id === file.id
                    ? 'bg-primary/10 border border-primary/20'
                    : 'hover:bg-muted/50'
                }`}
              >
                <div className="flex items-start gap-2">
                  <File className="w-4 h-4 mt-0.5 flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">{file.filename}</p>
                    <div className="flex items-center gap-2 mt-1">
                      {getStatusIcon(file.status)}
                      <span className="text-xs text-muted-foreground capitalize">
                        {file.status}
                      </span>
                    </div>
                    <div className="flex items-center gap-3 mt-1 text-xs text-muted-foreground">
                      <span>{formatFileSize(file.file_size)}</span>
                      {file.duration && <span>{formatDuration(file.duration)}</span>}
                    </div>
                  </div>
                </div>
              </button>
            ))
          )}
        </div>
      </ScrollArea>
    </div>
  );
}
