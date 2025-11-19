'use client';

import { useCallback, useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import { useDropzone } from 'react-dropzone';
import { Card, CardContent } from '@/frontend/components/ui/card';
import { Button } from '@/frontend/components/ui/button';
import { Upload, File, X } from 'lucide-react';
import { useUser } from '@supabase/auth-helpers-react';

export function Hero() {
  const router = useRouter();
  const user = useUser();
  const [files, setFiles] = useState<File[]>([]);

  const onDrop = useCallback((acceptedFiles: File[]) => {
    setFiles((prev) => [...prev, ...acceptedFiles]);
  }, []);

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
  });

  const removeFile = (index: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
  };

  const handleStartTranscribing = () => {
    if (user) {
      // User is authenticated, go to workspace
      router.push('/workspace');
    } else {
      // User needs to log in first
      router.push('/login');
    }
  };

  // Auto-redirect to workspace if user is already authenticated
  useEffect(() => {
    if (user) {
      router.push('/workspace');
    }
  }, [user, router]);

  return (
    <section className="container mx-auto px-6 lg:px-8 py-16 md:py-24">
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="text-4xl md:text-6xl font-bold mb-6 text-foreground">
          Transform Audio & Video with AI
        </h1>
        <p className="text-xl md:text-2xl text-muted-foreground mb-12">
          Professional transcription. 3 free to start.
        </p>

        <Card className="border-2 border-dashed border-primary/50 hover:border-primary transition-colors">
          <CardContent className="p-8 md:p-12">
            <div
              {...getRootProps()}
              className={`cursor-pointer transition-all ${
                isDragActive ? 'scale-[0.98] opacity-80' : ''
              }`}
            >
              <input {...getInputProps()} />
              <div className="flex flex-col items-center justify-center space-y-4">
                <div className={`p-6 rounded-full ${isDragActive ? 'bg-primary/20' : 'bg-muted'} transition-colors`}>
                  <Upload className={`w-12 h-12 ${isDragActive ? 'text-primary' : 'text-muted-foreground'}`} />
                </div>

                {isDragActive ? (
                  <p className="text-lg font-medium text-primary">Drop your files here...</p>
                ) : (
                  <>
                    <div className="space-y-2">
                      <p className="text-lg font-medium text-foreground">
                        Drag & drop your audio or video files here
                      </p>
                      <p className="text-sm text-muted-foreground">
                        or click to browse
                      </p>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      Supports: MP3, WAV, M4A, MP4, MOV, AVI
                    </p>
                  </>
                )}
              </div>
            </div>

            {files.length > 0 && (
              <div className="mt-8 space-y-3">
                <h3 className="text-sm font-semibold text-foreground text-left">
                  Uploaded Files ({files.length})
                </h3>
                <div className="space-y-2">
                  {files.map((file, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-3 bg-muted rounded-lg group"
                    >
                      <div className="flex items-center gap-3 flex-1 min-w-0">
                        <File className="w-4 h-4 text-primary flex-shrink-0" />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-foreground truncate">
                            {file.name}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {formatFileSize(file.size)}
                          </p>
                        </div>
                      </div>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          removeFile(index);
                        }}
                        className="p-1 hover:bg-destructive/10 rounded-md transition-colors opacity-0 group-hover:opacity-100"
                        aria-label="Remove file"
                      >
                        <X className="w-4 h-4 text-destructive" />
                      </button>
                    </div>
                  ))}
                </div>

                {/* Start Transcribing Button */}
                <Button
                  onClick={handleStartTranscribing}
                  className="w-full mt-4"
                  size="lg"
                >
                  {user ? 'Go to Workspace' : 'Sign In to Start Transcribing'}
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
