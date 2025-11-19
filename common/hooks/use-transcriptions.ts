/**
 * useTranscriptions Hook - Manages transcription jobs with real-time updates
 * Subscribes to changes in the transcription_jobs table
 */

import { useEffect, useState } from 'react';
import { createClient } from '@/lib/auth/client';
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
  name?: string;
  type?: 'audio' | 'video';
}

export function useTranscriptions() {
  const [files, setFiles] = useState<TranscriptionFile[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const supabase = createClient();

  useEffect(() => {
    if (!supabase) {
      setLoading(false);
      return;
    }

    // Get current user
    const fetchTranscriptions = async () => {
      try {
        const { data: { user } } = await supabase.auth.getUser();
        
        if (!user) {
          setFiles([]);
          setLoading(false);
          return;
        }

        const { data, error: fetchError } = await supabase
          .from('transcription_jobs')
          .select('*')
          .eq('user_id', user.id)
          .order('created_at', { ascending: false });

        if (fetchError) throw fetchError;
        setFiles(data || []);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch transcriptions');
      } finally {
        setLoading(false);
      }
    };

    fetchTranscriptions();
  }, [supabase]);

  return { files, loading, error };
}
