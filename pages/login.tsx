import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import { createClient } from '@/lib/auth/client';
import { Button } from '@/shared/ui/button';
import { Input } from '@/shared/ui/input';
import { Label } from '@/shared/ui/label';
import { AuthLayout } from '@/shared/ui/auth-layout';
import { AlertCircle, Mail, Loader2 } from 'lucide-react';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [authMode, setAuthMode] = useState<'password' | 'magiclink'>('password');
  const [supabaseReady, setSupabaseReady] = useState(false);

  const supabase = createClient();

  useEffect(() => {
    if (supabase) {
      setSupabaseReady(true);
    } else {
      setError('Supabase is not configured. Please check your environment variables.');
    }
  }, [supabase]);

  const handleEmailLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!supabase) {
      setError('Authentication service is not available');
      return;
    }

    setLoading(true);
    setError('');
    setMessage('');

    try {
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) {
        setError(error.message);
      } else {
        setMessage('Signing in...');
        setTimeout(() => router.push('/dashboard'), 500);
      }
    } catch (err) {
      setError('An unexpected error occurred. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleMagicLinkLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!supabase) {
      setError('Authentication service is not available');
      return;
    }

    setLoading(true);
    setError('');
    setMessage('');

    try {
      const origin = typeof window !== 'undefined' ? window.location.origin : '';
      const { error } = await supabase.auth.signInWithOtp({
        email,
        options: {
          emailRedirectTo: `${origin}/api/auth/callback`,
        },
      });

      if (error) {
        setError(error.message);
      } else {
        setMessage('Check your email for a sign-in link!');
        setEmail('');
      }
    } catch (err) {
      setError('An unexpected error occurred. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    if (!supabase) {
      setError('Authentication service is not available');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const origin = typeof window !== 'undefined' ? window.location.origin : '';
      const { error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: `${origin}/api/auth/callback`,
        },
      });

      if (error) {
        setError(error.message);
      }
    } catch (err) {
      setError('An unexpected error occurred. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout
      title="Sign in to Soundscribe"
      description="Choose your preferred sign in method"
      footerText="Don't have an account?"
      footerLink={{
        text: 'Sign up',
        href: '/signup',
        label: 'Create account',
      }}
    >
      {!supabaseReady ? (
        <div className="p-4 bg-amber-900/20 border border-amber-700/50 rounded-lg flex gap-3">
          <AlertCircle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-semibold text-amber-600">Configuration Error</p>
            <p className="text-xs text-amber-500 mt-1">
              Supabase credentials are not configured. Please check your environment variables.
            </p>
          </div>
        </div>
      ) : (
        <>
          {error && (
            <div className="p-3 text-sm text-red-400 bg-red-900/20 border border-red-700/50 rounded-lg flex gap-2">
              <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
              {error}
            </div>
          )}

          {message && (
            <div className="p-3 text-sm text-emerald-400 bg-emerald-900/20 border border-emerald-700/50 rounded-lg flex gap-2">
              <Mail className="w-4 h-4 flex-shrink-0 mt-0.5" />
              {message}
            </div>
          )}

          {/* OAuth Options */}
          <div className="space-y-3">
            <Button
              type="button"
              variant="outline"
              className="w-full border-zinc-700 hover:border-amber-500/50 hover:bg-amber-500/5 transition"
              onClick={handleGoogleLogin}
              disabled={loading}
            >
              <svg className="mr-2 h-4 w-4" viewBox="0 0 24 24">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
              </svg>
              {loading ? 'Connecting...' : 'Continue with Google'}
            </Button>
          </div>

          {/* Divider */}
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-zinc-700" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="px-2 text-zinc-500 bg-zinc-950/80">Or continue with email</span>
            </div>
          </div>

          {/* Auth Mode Toggle */}
          <div className="flex gap-2 rounded-lg p-1 bg-zinc-900/50 border border-zinc-800">
            <button
              type="button"
              onClick={() => setAuthMode('password')}
              className={`flex-1 py-2 px-3 rounded text-sm font-medium transition ${
                authMode === 'password'
                  ? 'bg-amber-500/20 text-amber-400 border border-amber-500/50'
                  : 'text-zinc-400 hover:text-zinc-300'
              }`}
            >
              Password
            </button>
            <button
              type="button"
              onClick={() => setAuthMode('magiclink')}
              className={`flex-1 py-2 px-3 rounded text-sm font-medium transition ${
                authMode === 'magiclink'
                  ? 'bg-amber-500/20 text-amber-400 border border-amber-500/50'
                  : 'text-zinc-400 hover:text-zinc-300'
              }`}
            >
              Magic Link
            </button>
          </div>

          {/* Email/Password Form */}
          <form onSubmit={authMode === 'password' ? handleEmailLogin : handleMagicLinkLogin} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email" className="text-zinc-300">
                Email
              </Label>
              <Input
                id="email"
                type="email"
                placeholder="name@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                disabled={loading}
                className="bg-zinc-900 border-zinc-700 text-white placeholder:text-zinc-500 focus:border-amber-500/50 focus:ring-amber-500/20"
              />
            </div>

            {authMode === 'password' && (
              <div className="space-y-2">
                <Label htmlFor="password" className="text-zinc-300">
                  Password
                </Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  disabled={loading}
                  className="bg-zinc-900 border-zinc-700 text-white placeholder:text-zinc-500 focus:border-amber-500/50 focus:ring-amber-500/20"
                />
              </div>
            )}

            <Button
              type="submit"
              disabled={loading || !supabaseReady}
              className="w-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-black font-semibold transition"
            >
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  {authMode === 'password' ? 'Signing in...' : 'Sending link...'}
                </>
              ) : authMode === 'password' ? (
                'Sign in'
              ) : (
                'Send magic link'
              )}
            </Button>
          </form>
        </>
      )}
    </AuthLayout>
  );
}
