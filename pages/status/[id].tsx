import { GetServerSideProps } from 'next';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import { User } from '@supabase/supabase-js';
import { getSSRSession } from '@/auth/pages-router';
import { Button } from '@/frontend/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/frontend/components/ui/card';
import Link from 'next/link';
import { Loader2, CheckCircle, XCircle, Download, ArrowLeft } from 'lucide-react';

interface StatusPageProps {
  user: User;
  transcriptionId: string;
}

interface TranscriptionData {
  id: string;
  status: 'pending' | 'processing' | 'completed' | 'failed';
  original_filename: string;
  created_at: string;
  completed_at: string | null;
  error_message: string | null;
  r2_transcript_key: string | null;
  language: string | null;
  duration_seconds: number | null;
}

export default function StatusPage({ user, transcriptionId }: StatusPageProps) {
  const router = useRouter();
  const [transcription, setTranscription] = useState<TranscriptionData | null>(null);
  const [loading, setLoading] = useState(true);
  const [downloading, setDownloading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Fetch transcription status
  const fetchStatus = async () => {
    try {
      const response = await fetch(`/api/transcriptions/${transcriptionId}/status`);

      if (!response.ok) {
        throw new Error('Failed to fetch transcription status');
      }

      const data = await response.json();
      setTranscription(data);
      setLoading(false);
    } catch (error: any) {
      console.error('Error fetching status:', error);
      setError(error.message || 'Failed to fetch transcription status');
      setLoading(false);
    }
  };

  // Poll for status updates
  useEffect(() => {
    fetchStatus();

    // Poll every 2 seconds while processing
    const interval = setInterval(() => {
      if (transcription?.status === 'pending' || transcription?.status === 'processing') {
        fetchStatus();
      }
    }, 2000);

    return () => clearInterval(interval);
  }, [transcriptionId, transcription?.status]);

  // Handle download
  const handleDownload = async () => {
    setDownloading(true);
    try {
      const response = await fetch(`/api/transcriptions/${transcriptionId}/download`);

      if (!response.ok) {
        throw new Error('Failed to generate download link');
      }

      const { downloadUrl } = await response.json();

      // Open download in new tab
      window.open(downloadUrl, '_blank');
    } catch (error: any) {
      console.error('Error downloading:', error);
      setError(error.message || 'Failed to download transcript');
    } finally {
      setDownloading(false);
    }
  };

  const handleSignOut = async () => {
    const { createClient } = await import('@/auth/client');
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push('/');
  };

  // Status display component
  const StatusDisplay = () => {
    if (loading) {
      return (
        <div className="flex flex-col items-center gap-4 py-12">
          <Loader2 className="h-16 w-16 animate-spin text-primary" />
          <p className="text-lg font-medium">Loading...</p>
        </div>
      );
    }

    if (error || !transcription) {
      return (
        <div className="flex flex-col items-center gap-4 py-12">
          <XCircle className="h-16 w-16 text-destructive" />
          <div className="text-center space-y-2">
            <p className="text-lg font-medium">Error</p>
            <p className="text-sm text-muted-foreground">{error || 'Transcription not found'}</p>
          </div>
          <Link href="/upload">
            <Button>Upload New File</Button>
          </Link>
        </div>
      );
    }

    switch (transcription.status) {
      case 'pending':
      case 'processing':
        return (
          <div className="flex flex-col items-center gap-4 py-12">
            <Loader2 className="h-16 w-16 animate-spin text-primary" />
            <div className="text-center space-y-2">
              <p className="text-lg font-medium">
                {transcription.status === 'pending' ? 'Starting transcription...' : 'Processing audio...'}
              </p>
              <p className="text-sm text-muted-foreground">
                This may take a few minutes depending on file size
              </p>
            </div>
          </div>
        );

      case 'completed':
        return (
          <div className="flex flex-col items-center gap-6 py-12">
            <CheckCircle className="h-16 w-16 text-green-500" />
            <div className="text-center space-y-2">
              <p className="text-lg font-medium">Transcription Complete!</p>
              <p className="text-sm text-muted-foreground">
                Your audio has been successfully transcribed
              </p>
            </div>

            {/* Metadata */}
            <div className="w-full max-w-md space-y-2 text-sm">
              <div className="flex justify-between py-2 border-b">
                <span className="text-muted-foreground">Filename:</span>
                <span className="font-medium">{transcription.original_filename}</span>
              </div>
              {transcription.language && (
                <div className="flex justify-between py-2 border-b">
                  <span className="text-muted-foreground">Language:</span>
                  <span className="font-medium uppercase">{transcription.language}</span>
                </div>
              )}
              {transcription.duration_seconds && (
                <div className="flex justify-between py-2 border-b">
                  <span className="text-muted-foreground">Duration:</span>
                  <span className="font-medium">
                    {Math.floor(transcription.duration_seconds / 60)}:
                    {(transcription.duration_seconds % 60).toString().padStart(2, '0')}
                  </span>
                </div>
              )}
              {transcription.completed_at && (
                <div className="flex justify-between py-2 border-b">
                  <span className="text-muted-foreground">Completed:</span>
                  <span className="font-medium">
                    {new Date(transcription.completed_at).toLocaleString()}
                  </span>
                </div>
              )}
            </div>

            {/* Download Button */}
            <Button onClick={handleDownload} disabled={downloading} size="lg" className="gap-2">
              {downloading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Generating link...
                </>
              ) : (
                <>
                  <Download className="h-4 w-4" />
                  Download Transcript
                </>
              )}
            </Button>

            {/* Upload Another */}
            <Link href="/upload">
              <Button variant="outline">Upload Another File</Button>
            </Link>
          </div>
        );

      case 'failed':
        return (
          <div className="flex flex-col items-center gap-4 py-12">
            <XCircle className="h-16 w-16 text-destructive" />
            <div className="text-center space-y-2">
              <p className="text-lg font-medium">Transcription Failed</p>
              <p className="text-sm text-muted-foreground">
                {transcription.error_message || 'An error occurred during transcription'}
              </p>
            </div>
            <Link href="/upload">
              <Button>Try Again</Button>
            </Link>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="text-2xl font-bold">
            Soundscribe
          </Link>
          <nav className="flex items-center gap-4">
            <span className="text-sm text-muted-foreground">{user.email}</span>
            <Button variant="ghost" size="sm" onClick={handleSignOut}>
              Sign out
            </Button>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          {/* Back Button */}
          <Link href="/upload">
            <Button variant="ghost" size="sm" className="mb-6 gap-2">
              <ArrowLeft className="h-4 w-4" />
              Back to Upload
            </Button>
          </Link>

          {/* Status Card */}
          <Card>
            <CardHeader>
              <CardTitle>Transcription Status</CardTitle>
              <CardDescription>
                Track your audio transcription progress
              </CardDescription>
            </CardHeader>
            <CardContent>
              <StatusDisplay />
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}

export const getServerSideProps: GetServerSideProps = async (context) => {
  const session = await getSSRSession(context);

  if (!session) {
    return {
      redirect: {
        destination: '/',
        permanent: false,
      },
    };
  }

  const { id } = context.params as { id: string };

  return {
    props: {
      user: session.user,
      transcriptionId: id,
    },
  };
};
