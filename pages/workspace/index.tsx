/**
 * Workspace Page - Main transcription workspace
 * Features:
 * - User authentication check
 * - File library sidebar
 * - Transcription viewer/editor
 * - Real-time updates
 */

import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import { useAuth } from '@/hooks/use-auth';
import { useTranscriptions, type TranscriptionFile } from '@/hooks/use-transcriptions';
import { useUpload } from '@/hooks/use-upload';
import { LibrarySidebar } from '@/frontend/components/workspace/LibrarySidebar';
import { Button } from '@/frontend/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/frontend/components/ui/card';
import { Badge } from '@/frontend/components/ui/badge';
import { Skeleton } from '@/frontend/components/ui/skeleton';
import { LogOut, User, Sparkles } from 'lucide-react';
import { useSupabaseClient } from '@supabase/auth-helpers-react';

export default function WorkspacePage() {
  const router = useRouter();
  const supabase = useSupabaseClient();
  const { user, profile, loading: authLoading } = useAuth();
  const { files, loading: filesLoading } = useTranscriptions();
  const { uploadFile, uploadMultipleFiles, isUploading } = useUpload();
  const [activeFile, setActiveFile] = useState<TranscriptionFile | null>(null);

  // Redirect to login if not authenticated
  useEffect(() => {
    if (!authLoading && !user) {
      router.push('/login');
    }
  }, [user, authLoading, router]);

  // Set first file as active when files load
  useEffect(() => {
    if (files.length > 0 && !activeFile) {
      setActiveFile(files[0]);
    }
  }, [files, activeFile]);

  const handleUpload = async (uploadFiles: File[]) => {
    try {
      await uploadMultipleFiles(uploadFiles);
    } catch (error) {
      console.error('Upload failed:', error);
    }
  };

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    router.push('/');
  };

  if (authLoading || filesLoading) {
    return (
      <div className="flex h-screen">
        <div className="w-80 border-r p-4 space-y-4">
          <Skeleton className="h-8 w-full" />
          <Skeleton className="h-32 w-full" />
          <Skeleton className="h-20 w-full" />
          <Skeleton className="h-20 w-full" />
        </div>
        <div className="flex-1 p-8 space-y-4">
          <Skeleton className="h-12 w-full" />
          <Skeleton className="h-64 w-full" />
        </div>
      </div>
    );
  }

  if (!user) {
    return null; // Will redirect to login
  }

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      {/* Sidebar */}
      <LibrarySidebar
        files={files}
        activeFile={activeFile}
        onSelectFile={setActiveFile}
        onUpload={handleUpload}
        isUploading={isUploading}
      />

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
          <div className="flex h-16 items-center px-6 gap-4 justify-between">
            <div className="flex items-center gap-3">
              <Sparkles className="w-6 h-6 text-primary" />
              <h1 className="text-xl font-bold">Soundscribe Studio</h1>
            </div>

            <div className="flex items-center gap-4">
              {/* User Info */}
              {profile && (
                <div className="flex items-center gap-3">
                  <div className="text-right">
                    <p className="text-sm font-medium">{user.email}</p>
                    <p className="text-xs text-muted-foreground">
                      {profile.minutes_used}/{profile.minutes_limit} min used
                    </p>
                  </div>
                  <Badge variant={profile.subscription_tier === 'free' ? 'secondary' : 'default'}>
                    {profile.subscription_tier}
                  </Badge>
                </div>
              )}

              <Button variant="ghost" size="sm" onClick={handleSignOut}>
                <LogOut className="w-4 h-4 mr-2" />
                Sign Out
              </Button>
            </div>
          </div>
        </header>

        {/* Content Area */}
        <main className="flex-1 overflow-auto p-6">
          {activeFile ? (
            <Card className="max-w-4xl mx-auto">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle>{activeFile.filename}</CardTitle>
                    <CardDescription className="mt-2">
                      Status: <span className="capitalize font-medium">{activeFile.status}</span>
                    </CardDescription>
                  </div>
                  <Badge
                    variant={
                      activeFile.status === 'completed'
                        ? 'default'
                        : activeFile.status === 'failed'
                        ? 'destructive'
                        : 'secondary'
                    }
                  >
                    {activeFile.status}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* File Info */}
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-muted-foreground">Language</p>
                    <p className="font-medium">{activeFile.language || 'Auto-detect'}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Duration</p>
                    <p className="font-medium">
                      {activeFile.duration ? `${Math.floor(activeFile.duration / 60)}:${(activeFile.duration % 60).toString().padStart(2, '0')}` : 'Unknown'}
                    </p>
                  </div>
                  {activeFile.has_speakers && (
                    <div>
                      <p className="text-muted-foreground">Speaker Diarization</p>
                      <p className="font-medium">Enabled</p>
                    </div>
                  )}
                  {activeFile.has_captions && (
                    <div>
                      <p className="text-muted-foreground">Captions</p>
                      <p className="font-medium">Generated</p>
                    </div>
                  )}
                </div>

                {/* Transcript */}
                {activeFile.status === 'completed' && activeFile.transcript_text ? (
                  <div className="mt-6">
                    <h3 className="text-lg font-semibold mb-3">Transcript</h3>
                    <div className="p-4 bg-muted/30 rounded-lg border">
                      <p className="whitespace-pre-wrap leading-relaxed">
                        {activeFile.transcript_text}
                      </p>
                    </div>
                  </div>
                ) : activeFile.status === 'processing' ? (
                  <div className="mt-6 p-8 text-center">
                    <div className="inline-flex items-center gap-2 text-muted-foreground">
                      <div className="w-4 h-4 border-2 border-primary border-t-transparent rounded-full animate-spin" />
                      <p>Processing transcription...</p>
                    </div>
                  </div>
                ) : activeFile.status === 'failed' ? (
                  <div className="mt-6 p-4 bg-destructive/10 border border-destructive/20 rounded-lg">
                    <p className="text-destructive font-medium">
                      Transcription failed. Please try uploading the file again.
                    </p>
                  </div>
                ) : (
                  <div className="mt-6 p-8 text-center text-muted-foreground">
                    <p>Waiting to start transcription...</p>
                  </div>
                )}
              </CardContent>
            </Card>
          ) : (
            <div className="flex items-center justify-center h-full">
              <Card className="max-w-md">
                <CardHeader>
                  <CardTitle>Welcome to Soundscribe Studio</CardTitle>
                  <CardDescription>
                    Upload your first audio or video file to get started with AI-powered transcription.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Sparkles className="w-4 h-4" />
                    <p>
                      You have {profile?.minutes_limit || 60} free minutes to start
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
