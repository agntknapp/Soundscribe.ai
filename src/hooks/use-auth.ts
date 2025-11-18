/**
 * useAuth Hook - Manages user authentication state
 * Uses Supabase Auth Helpers for session management
 */

import { useUser, useSession, useSupabaseClient } from '@supabase/auth-helpers-react';
import { useEffect, useState } from 'react';
import type { User } from '@supabase/supabase-js';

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
  const supabase = useSupabaseClient();
  const user = useUser();
  const session = useSession();
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      // Fetch user profile from user_profiles table
      const fetchProfile = async () => {
        try {
          const { data, error } = await supabase
            .from('user_profiles')
            .select('*')
            .eq('id', user.id)
            .single();

          if (error) throw error;
          setProfile(data);
        } catch (error) {
          console.error('Error fetching profile:', error);
        } finally {
          setLoading(false);
        }
      };

      fetchProfile();
    } else {
      setProfile(null);
      setLoading(false);
    }
  }, [user, supabase]);

  return {
    user,
    profile,
    session,
    loading,
    isAuthenticated: !!user,
  };
}
