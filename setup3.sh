#!/bin/bash

echo "🧠 Generating Logic Layer (Supabase Hooks)..."

# 1. Create use-auth.ts
# Handles Authentication and Profile fetching
echo "📝 Creating hooks/use-auth.ts..."
cat << 'EOF' > hooks/use-auth.ts
import { useState, useEffect } from 'react';
import { useUser, useSupabaseClient } from '@supabase/auth-helpers-react';
import { User } from '@/lib/types';

export function useAuth() {
  const supabaseUser = useUser();
  const supabase = useSupabaseClient();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function getProfile() {
      if (!supabaseUser) {
        setUser(null);
        setLoading(false);
        return;
      }

      // Fetch profile from 'user_profiles' table
      const { data, error } = await supabase
        .from('user_profiles')
        .select('*')
        .eq('id', supabaseUser.id)
        .single();

      if (data) {
        setUser({
          id: supabaseUser.id,
          email: supabaseUser.email || '',
          name: data.full_name || supabaseUser.email?.split('@')[0] || 'User',
          tier: data.tier || 'free', // Default to free if null
          minutes_used: data.minutes_used || 0,
          minutes_limit: data.minutes_quota || 60,
        });
      } else {
        // Fallback if profile doesn't exist yet (e.g. just signed up)
        setUser({
          id: supabaseUser.id,
          email: supabaseUser.email || '',
          name: supabaseUser.email?.split('@')[0] || 'User',
          tier: 'free',
          minutes_used: 0,
          minutes_limit: 60,
        });
      }
      setLoading(false);
    }

    getProfile();
  }, [supabaseUser, supabase]);

  const signInWithGoogle = async () => {
    await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: `${window.location.origin}/workspace`,
      },
    });
  };

  const signOut = async () => {
    await supabase.auth.signOut();
    setUser(null);
  };

  return {
    user,
    isAuthenticated: !!user,
    loading,
    signInWithGoogle,
    signOut,
  };
}
EOF

# 2. Create use-transcriptions.ts
# Handles Real-time Database Subscriptions
echo "📝 Creating hooks/use-transcriptions.ts..."
cat << 'EOF' > hooks/use-transcriptions.ts
import { useState, useEffect } from 'react';
import { useSupabaseClient } from '@supabase/auth-helpers-react';
import { TranscriptionFile } from '@/lib/types';

export function useTranscriptions(userId?: string) {
  const supabase = useSupabaseClient();
  const [files, setFiles] = useState<TranscriptionFile[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!userId) return;

    // 1. Fetch Initial Data
    const fetchJobs = async () => {
      const { data, error } = await supabase
        .from('transcription_jobs')
        .select('*')
        .eq('user_id', userId)
        .order('created_at', { ascending: false });

      if (data) {
        // Map DB columns to our UI type if names differ, otherwise cast
        setFiles(data as unknown as TranscriptionFile[]);
      }
      setIsLoading(false);
    };

    fetchJobs();

    // 2. Set up Real-time Subscription
    const channel = supabase
      .channel('realtime-jobs')
      .on(
        'postgres_changes',
        {
          event: '*', // Listen for INSERT, UPDATE, DELETE
          schema: 'public',
          table: 'transcription_jobs',
          filter: `user_id=eq.${userId}`,
        },
        (payload) => {
          if (payload.eventType === 'INSERT') {
            setFiles((prev) => [payload.new as unknown as TranscriptionFile, ...prev]);
          } else if (payload.eventType === 'UPDATE') {
            setFiles((prev) =>
              prev.map((file) =>
                file.id === payload.new.id ? (payload.new as unknown as TranscriptionFile) : file
              )
            );
          } else if (payload.eventType === 'DELETE') {
            setFiles((prev) => prev.filter((file) => file.id !== payload.old.id));
          }
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [userId, supabase]);

  return { files, isLoading };
}
EOF

# 3. Create use-upload.ts
# Handles Storage Upload + DB Insertion
echo "📝 Creating hooks/use-upload.ts..."
cat << 'EOF' > hooks/use-upload.ts
import { useState } from 'react';
import { useSupabaseClient } from '@supabase/auth-helpers-react';
import { v4 as uuidv4 } from 'uuid';

export function useUpload(userId?: string) {
  const supabase = useSupabaseClient();
  const [isUploading, setIsUploading] = useState(false);
  const [progress, setProgress] = useState(0);

  const uploadFile = async (file: File) => {
    if (!userId) throw new Error('User not logged in');

    setIsUploading(true);
    setProgress(0);

    try {
      // 1. Upload to Supabase Storage
      const fileExt = file.name.split('.').pop();
      const fileName = `${uuidv4()}.${fileExt}`;
      const filePath = `${userId}/${fileName}`;

      const { error: uploadError } = await supabase.storage
        .from('raw-uploads')
        .upload(filePath, file, {
          cacheControl: '3600',
          upsert: false,
        });

      if (uploadError) throw uploadError;

      // 2. Create Database Record
      // This triggers the backend processing (via Supabase Webhooks or Edge Functions)
      const { error: dbError } = await supabase
        .from('transcription_jobs')
        .insert({
          user_id: userId,
          file_path: filePath,
          name: file.name, // Ensure DB column matches 'name' or 'original_filename'
          type: file.type.startsWith('video') ? 'video' : 'audio',
          status: 'processing', // Optimistic status
          duration: 0, // Will be updated by worker
          created_at: new Date().toISOString(),
        });

      if (dbError) throw dbError;

      setProgress(100);
      return true;

    } catch (error) {
      console.error('Upload failed:', error);
      alert('Upload failed. Please try again.');
      return false;
    } finally {
      setIsUploading(false);
    }
  };

  return { uploadFile, isUploading, progress };
}
EOF

echo "✅ Logic Layer generated in /hooks."