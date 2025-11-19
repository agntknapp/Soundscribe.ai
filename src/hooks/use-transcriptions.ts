/**
 * useTranscriptions Hook - Manages transcription jobs with real-time updates
 * Subscribes to changes in the transcription_jobs table
 */

import { useEffect, useState } from 'react';
import { useSupabaseClient, useUser } from '@supabase/auth-helpers-react';
import type { RealtimeChannel } from '@supabase/supabase-js';

export interface TranscriptionFile {
  id: string;
  user_id: string;
  filename: string;
  file_url: string;
  file_size: number;
  duration?: number;
  status: 'pending' | 'processing' | 'completed' | 'failed';
  transcript_text?: string;
  language?: string;
  has_speakers: boolean;
  speaker_data?: any;
  has_captions: boolean;
  caption_style?: any;
  caption_video_url?: string;
  created_at: string;
  updated_at?: string;
  completed_at?: string;
}

export function useTranscriptions() {
  const supabase = useSupabaseClient();
  const user = useUser();
  const [files, setFiles] = useState<TranscriptionFile[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!user) {
      setFiles([]);
      setLoading(false);
      return;
    }

    // Fetch initial transcriptions
    const fetchTranscriptions = async () => {
      try {
        const { data, error: fetchError } = await supabase
          .from('transcription_jobs')
          .select('*')
          .eq('user_id', user.id)
          .order('created_at', { ascending: false });

        if (fetchError) throw fetchError;
        setFiles(data || []);
      } catch (err: any) {
        console.error('Error fetching transcriptions:', err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchTranscriptions();

    // Set up real-time subscription
    const channel: RealtimeChannel = supabase
      .channel('transcription_changes')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'transcription_jobs',
          filter: `user_id=eq.${user.id}`,
        },
        (payload) => {
          if (payload.eventType === 'INSERT') {
            setFiles((prev) => [payload.new as TranscriptionFile, ...prev]);
          } else if (payload.eventType === 'UPDATE') {
            setFiles((prev) =>
              prev.map((file) =>
                file.id === payload.new.id ? (payload.new as TranscriptionFile) : file
              )
            );
          } else if (payload.eventType === 'DELETE') {
            setFiles((prev) => prev.filter((file) => file.id !== payload.old.id));
          }
        }
      )
      .subscribe();

    // Cleanup subscription on unmount
    return () => {
      supabase.removeChannel(channel);
    };
  }, [user, supabase]);

  const refreshTranscriptions = async () => {
    if (!user) return;

    setLoading(true);
    try {
      const { data, error: fetchError } = await supabase
        .from('transcription_jobs')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false });

      if (fetchError) throw fetchError;
      setFiles(data || []);
    } catch (err: any) {
      console.error('Error refreshing transcriptions:', err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return {
    files,
    loading,
    error,
    refreshTranscriptions,
  };
}
