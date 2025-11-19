'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import { createClient } from '@/lib/auth/client';
import type { User } from '@supabase/supabase-js';

interface UseAuthOptions {
  redirectTo?: string;
  redirectIfUnauthenticated?: boolean;
}

interface UseAuthReturn {
  user: User | null;
  loading: boolean;
  isAuthenticated: boolean;
}

export function useAuth(options: UseAuthOptions = {}): UseAuthReturn {
  const { redirectTo = '/login', redirectIfUnauthenticated = false } = options;
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkAuth = async () => {
      const supabase = createClient();

      if (!supabase) {
        setLoading(false);
        if (redirectIfUnauthenticated) {
          router.push(redirectTo);
        }
        return;
      }

      try {
        const {
          data: { session },
        } = await supabase.auth.getSession();

        if (!session) {
          setUser(null);
          if (redirectIfUnauthenticated) {
            router.push(redirectTo);
          }
        } else {
          setUser(session.user);
        }
      } catch (error) {
        console.error('Error checking authentication:', error);
        setUser(null);
        if (redirectIfUnauthenticated) {
          router.push(redirectTo);
        }
      } finally {
        setLoading(false);
      }
    };

    checkAuth();
  }, [router, redirectTo, redirectIfUnauthenticated]);

  return {
    user,
    loading,
    isAuthenticated: !!user,
  };
}
