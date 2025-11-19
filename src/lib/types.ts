// Types used across the app
export interface TranscriptSegment {
    id: string;
    start_time: number;
    end_time: number;
    text: string;
}

export interface TranscriptionFile {
    id: string;
    name: string;
    type: 'audio' | 'video';
    duration: number;
    status: 'idle' | 'processing' | 'completed' | 'error';
    progress?: number;
}
