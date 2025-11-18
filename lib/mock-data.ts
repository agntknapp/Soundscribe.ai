import { TranscriptionFile, TranscriptSegment, Speaker } from './types';

export const MOCK_FILES: TranscriptionFile[] = [
  {
    id: '1',
    name: 'video.mp4',
    type: 'video',
    duration: 332,
    status: 'completed',
    created_at: '2024-01-15T10:30:00Z'
  },
  {
    id: '2',
    name: 'podcast_interview.wav',
    type: 'audio',
    duration: 2847,
    status: 'processing',
    progress: 67,
    created_at: '2024-01-15T14:20:00Z'
  },
  {
    id: '3',
    name: 'meeting_recording.mp4',
    type: 'video',
    duration: 1523,
    status: 'completed',
    created_at: '2024-01-14T09:15:00Z'
  }
];

export const MOCK_TRANSCRIPT: TranscriptSegment[] = [
  {
    id: '1',
    timestamp: '00:00:05',
    start_time: 5.2,
    end_time: 9.8,
    speaker: 'Speaker A',
    speaker_id: 'spk_1',
    speaker_color: 'text-indigo-400',
    text: "Welcome to the future of sound. This is Soundscribe, and today we're going to explore how AI is transforming audio transcription."
  },
  {
    id: '2',
    timestamp: '00:00:10',
    start_time: 10.1,
    end_time: 18.5,
    speaker: 'Speaker B',
    speaker_id: 'spk_2',
    speaker_color: 'text-teal-500',
    text: "It's incredibly fast. The architecture is modular, which means we can add features like speaker detection and translation seamlessly."
  },
  {
    id: '3',
    timestamp: '00:00:19',
    start_time: 19.0,
    end_time: 27.3,
    speaker: 'Speaker A',
    speaker_id: 'spk_1',
    speaker_color: 'text-indigo-400',
    text: "Exactly. And the best part? Users can identify speakers, translate to multiple languages, and even generate dubbed audio in different voices."
  },
  {
    id: '4',
    timestamp: '00:00:28',
    start_time: 28.0,
    end_time: 35.2,
    speaker: 'Speaker B',
    speaker_id: 'spk_2',
    speaker_color: 'text-teal-500',
    text: "The pro features are locked behind a tier system, which creates a clear upgrade path. Users see what they're missing and can unlock it instantly."
  }
];

export const MOCK_SPEAKERS: Speaker[] = [
  {
    id: 'spk_1',
    label: 'Speaker A',
    color: 'bg-indigo-500',
    textColor: 'text-indigo-400',
    percentage: 73,
    segments: 8
  },
  {
    id: 'spk_2',
    label: 'Speaker B',
    color: 'bg-teal-500',
    textColor: 'text-teal-500',
    percentage: 18,
    segments: 4
  },
  {
    id: 'spk_3',
    label: 'Unidentified',
    color: 'bg-zinc-600',
    textColor: 'text-zinc-400',
    percentage: 9,
    segments: 2
  }
];
