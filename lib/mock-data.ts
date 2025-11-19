import { TranscriptSegment, Speaker } from '@/common/types';

// Mock transcript data used for development and UI preview
export const MOCK_TRANSCRIPT: TranscriptSegment[] = [
    {
        id: 'seg-1',
        start_time: 0,
        end_time: 5,
        text: 'Welcome to Soundscribe AI.',
    },
    {
        id: 'seg-2',
        start_time: 5,
        end_time: 10,
        text: 'This is a sample transcription segment.',
    },
    {
        id: 'seg-3',
        start_time: 10,
        end_time: 15,
        text: 'Feel free to replace this with real data.',
    },
];

// Mock speakers data for development and UI preview
export const MOCK_SPEAKERS: Speaker[] = [
    {
        id: 'speaker-1',
        name: 'Speaker 1',
        color: '#6366f1',
    },
    {
        id: 'speaker-2',
        name: 'Speaker 2',
        color: '#8b5cf6',
    },
];
