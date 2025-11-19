import { TranscriptSegment } from '@/lib/types';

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
