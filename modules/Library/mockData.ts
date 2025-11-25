export interface ProjectFile {
  id: string;
  filename: string;
  type: 'audio' | 'video';
  status: 'ready' | 'processing' | 'draft';
  duration: string;
  createdAt: string;
  progress?: number; // For processing status (0-100)
}

export const mockFiles: ProjectFile[] = [
  {
    id: 'A',
    filename: 'Product Demo Recording.mp4',
    type: 'video',
    status: 'ready',
    duration: '5:42',
    createdAt: '2h ago',
  },
  {
    id: 'B',
    filename: 'Podcast Episode 42.mp3',
    type: 'audio',
    status: 'processing',
    duration: '48:15',
    createdAt: '1h ago',
    progress: 60,
  },
  {
    id: 'C',
    filename: 'Meeting Notes Audio.mp3',
    type: 'audio',
    status: 'draft',
    duration: '12:08',
    createdAt: 'Yesterday',
  },
];
