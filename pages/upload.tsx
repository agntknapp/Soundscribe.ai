import { GetServerSideProps } from 'next';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import { useDropzone } from 'react-dropzone';
import { User } from '@supabase/supabase-js';
import { getSSRSession } from '@/auth/pages-router';
import { Button } from '@/frontend/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/frontend/components/ui/card';
import Link from 'next/link';
import { Upload, Loader2, AlertCircle } from 'lucide-react';

interface UploadPageProps {
  user: User;
}

interface UsageData {
  used: number;
  limit: number;
  remaining: number;
  canUpload: boolean;
}

export default function UploadPage({ user }: UploadPageProps) {
  const router = useRouter();
  const [usage, setUsage] = useState<UsageData | null>(null);
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState<string | null>(null);

  // Fetch usage on mount
  useEffect(() => {
    fetchUsage();
  }, []);

  const fetchUsage = async () => {
    try {
      const response = await fetch('/api/transcriptions/usage');
      if (response.ok) {
        const data = await response.json();
        setUsage(data);
      }
    } catch (error) {
      console.error('Error fetching usage:', error);
    }
  };

  const onDrop = async (acceptedFiles: File[]) => {
    if (acceptedFiles.length === 0) return;

    const file = acceptedFiles[0];
    setError(null);
    setUploading(true);
    setProgress(0);

    try {
      // Check if user can upload
      if (!usage?.canUpload) {
        setError("You've used your 3 free transcriptions this month! Upgrade to Pro for unlimited transcriptions.");
        setUploading(false);
        return;
      }

      // Step 1: Get pre-signed upload URL
      setProgress(10);
      const urlResponse = await fetch('/api/upload/generate-url', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          filename: file.name,
          contentType: file.type,
          fileSize: file.size,
        }),
      });

      if (!urlResponse.ok) {
        const errorData = await urlResponse.json();
        throw new Error(errorData.error || 'Failed to generate upload URL');
      }

      const { uploadUrl, fileKey } = await urlResponse.json();

      // Step 2: Upload file to R2
      setProgress(30);
      const uploadResponse = await fetch(uploadUrl, {
        method: 'PUT',
        body: file,
        headers: {
          'Content-Type': file.type,
        },
      });

      if (!uploadResponse.ok) {
        throw new Error('Failed to upload file to storage');
      }

      setProgress(70);

      // Step 3: Create transcription record
      const createResponse = await fetch('/api/transcriptions/create', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          filename: file.name,
          fileSize: file.size,
          r2AudioKey: fileKey,
        }),
      });

      if (!createResponse.ok) {
        const errorData = await createResponse.json();
        throw new Error(errorData.message || errorData.error || 'Failed to create transcription');
      }

      const { id } = await createResponse.json();

      setProgress(100);

      // Redirect to status page
      router.push(`/status/${id}`);
    } catch (error: any) {
      console.error('Upload error:', error);
      setError(error.message || 'Failed to upload file');
      setUploading(false);
      setProgress(0);
    }
  };

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'audio/*': ['.mp3', '.wav', '.m4a', '.mp4', '.webm', '.ogg', '.flac'],
    },
    maxFiles: 1,
    maxSize: 25 * 1024 * 1024, // 25MB
    disabled: uploading || !usage?.canUpload,
  });

  const handleSignOut = async () => {
    const { createClient } = await import('@/auth/client');
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push('/');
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
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-2">Upload Audio</h1>
            <p className="text-muted-foreground">
              Upload an audio file to transcribe with AI
            </p>
          </div>

          {/* Usage Display */}
          {usage && (
            <Card className="mb-6">
              <CardHeader>
                <CardTitle className="text-lg">Free Tier Usage</CardTitle>
                <CardDescription>
                  {usage.canUpload ? (
                    <>
                      <span className="font-semibold text-foreground">
                        {usage.remaining} of {usage.limit}
                      </span>{' '}
                      free transcriptions remaining this month
                    </>
                  ) : (
                    <>
                      <span className="font-semibold text-destructive">
                        {usage.used} of {usage.limit}
                      </span>{' '}
                      free transcriptions used this month
                    </>
                  )}
                </CardDescription>
              </CardHeader>
            </Card>
          )}

          {/* Upload Area */}
          <Card>
            <CardContent className="pt-6">
              {usage?.canUpload ? (
                <div
                  {...getRootProps()}
                  className={`
                    border-2 border-dashed rounded-lg p-12 text-center cursor-pointer transition-colors
                    ${isDragActive ? 'border-primary bg-primary/5' : 'border-muted-foreground/25'}
                    ${uploading ? 'opacity-50 cursor-not-allowed' : 'hover:border-primary hover:bg-primary/5'}
                  `}
                >
                  <input {...getInputProps()} />

                  {uploading ? (
                    <div className="flex flex-col items-center gap-4">
                      <Loader2 className="h-12 w-12 animate-spin text-primary" />
                      <div className="space-y-2">
                        <p className="text-lg font-medium">Uploading...</p>
                        <div className="w-64 h-2 bg-muted rounded-full overflow-hidden">
                          <div
                            className="h-full bg-primary transition-all duration-300"
                            style={{ width: `${progress}%` }}
                          />
                        </div>
                        <p className="text-sm text-muted-foreground">{progress}%</p>
                      </div>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center gap-4">
                      <Upload className="h-12 w-12 text-muted-foreground" />
                      <div className="space-y-2">
                        <p className="text-lg font-medium">
                          {isDragActive ? 'Drop your audio file here' : 'Drag & drop audio file'}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          or click to browse
                        </p>
                        <p className="text-xs text-muted-foreground">
                          MP3, WAV, M4A, or other audio formats • Max 25MB
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <div className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-12 text-center">
                  <div className="flex flex-col items-center gap-4">
                    <AlertCircle className="h-12 w-12 text-destructive" />
                    <div className="space-y-2">
                      <p className="text-lg font-medium">Monthly Limit Reached</p>
                      <p className="text-sm text-muted-foreground max-w-md">
                        You've used your 3 free transcriptions this month! Upgrade to Pro for unlimited transcriptions.
                      </p>
                    </div>
                    <Link href="/pricing">
                      <Button>View Plans</Button>
                    </Link>
                  </div>
                </div>
              )}

              {/* Error Message */}
              {error && (
                <div className="mt-4 p-4 bg-destructive/10 border border-destructive/20 rounded-lg">
                  <p className="text-sm text-destructive">{error}</p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Help Text */}
          <div className="mt-6 text-center text-sm text-muted-foreground">
            <p>
              Need unlimited transcriptions?{' '}
              <Link href="/pricing" className="text-primary hover:underline">
                Upgrade to Pro
              </Link>
            </p>
          </div>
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

  return {
    props: {
      user: session.user,
    },
  };
};
