/**
 * useAuth Hook - Manages user authentication state
 * Uses Supabase with SSR support
 */

import { useEffect, useState } from 'react';
import { createClient } from '@/lib/auth/client';
import type { User as SupabaseUser, Session } from '@supabase/supabase-js';

interface UserProfile {
  id: string;
  email: string;
  subscription_tier: 'free' | 'pro' | 'premium';
  subscription_status: string;
  minutes_used: number;
  minutes_limit: number;
  theme?: 'light' | 'dark' | 'system';
  default_language?: string;
}

export function useAuth() {
  const [user, setUser] = useState<SupabaseUser | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const supabase = createClient();

  useEffect(() => {
    if (!supabase) {
      setLoading(false);
      return;
    }

    // Get current session
    const getUser = async () => {
      try {
        const { data: { user: currentUser } } = await supabase.auth.getUser();
        setUser(currentUser);

        if (currentUser) {
          // Fetch user profile from user_profiles table
          const { data, error } = await supabase
            .from('user_profiles')
            .select('*')
            .eq('id', currentUser.id)
            .single();

          if (error) {
            console.warn('Could not fetch profile:', error.message);
          } else if (data) {
            setProfile(data);
          }
        }
      } catch (error) {
        console.error('Error fetching auth state:', error);
      } finally {
        setLoading(false);
      }
    };

    getUser();

    // Subscribe to auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event: string, session: Session | null) => {
      setUser(session?.user ?? null);
    });

    return () => {
      subscription.unsubscribe();
    };
  }, [supabase]);

  return {
    user,
    profile,
    loading,
    isAuthenticated: !!user,
  };
}
