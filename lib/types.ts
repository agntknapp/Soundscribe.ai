export interface TranscriptionFile {
  id: string;
  name: string;
  type: 'audio' | 'video';
  duration: number;
  status: 'processing' | 'completed' | 'failed';
  progress?: number;
  created_at: string;
  audio_url?: string;
  video_url?: string;
}

export interface TranscriptSegment {
  id: string;
  timestamp: string;
  start_time: number;
  end_time: number;
  speaker: string;
  speaker_id: string;
  speaker_color: string;
  text: string;
}

export interface Speaker {
  id: string;
  label: string;
  color: string;
  textColor: string;
  percentage: number;
  segments: number;
}

export interface User {
  id: string;
  email: string;
  name: string;
  tier: 'free' | 'pro' | 'enterprise';
  minutes_used: number;
  minutes_limit: number;
}
