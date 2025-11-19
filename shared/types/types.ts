// Types used across the app
export interface TranscriptSegment {
    id: string;
    start_time: number;
    end_time: number;
    text: string;
    timestamp?: string;
    speaker?: string;
    speaker_color?: string;
}

export interface TranscriptionFile {
    id: string;
    name: string;
    type: 'audio' | 'video';
    duration: number;
    status: 'idle' | 'processing' | 'completed' | 'error';
    progress?: number;
}

export interface Speaker {
    id: string;
    name: string;
    label?: string;
    color: string;
    percentage?: number;
}

export interface User {
    id: string;
    email: string;
    name?: string;
    minutes_used?: number;
    minutes_limit?: number;
    subscription_tier?: 'free' | 'pro' | 'enterprise';
    tier?: 'free' | 'pro' | 'enterprise';
}
