export interface ProjectFile {
  id: string;
  filename: string;
  type: 'audio' | 'video';
  status: 'processing' | 'ready';
  duration: string;
  createdAt: string;
}

export const mockFiles: ProjectFile[] = [
  {
    id: '1',
    filename: 'Product Demo Recording.mp4',
    type: 'video',
    status: 'ready',
    duration: '5:42',
    createdAt: '2025-11-24',
  },
  {
    id: '2',
    filename: 'Podcast Episode 42.mp3',
    type: 'audio',
    status: 'ready',
    duration: '48:15',
    createdAt: '2025-11-23',
  },
  {
    id: '3',
    filename: 'Interview with Sarah.mp4',
    type: 'video',
    status: 'processing',
    duration: '22:33',
    createdAt: '2025-11-23',
  },
  {
    id: '4',
    filename: 'Meeting Notes Audio.mp3',
    type: 'audio',
    status: 'ready',
    duration: '12:08',
    createdAt: '2025-11-22',
  },
  {
    id: '5',
    filename: 'Tutorial Video.mp4',
    type: 'video',
    status: 'processing',
    duration: '15:20',
    createdAt: '2025-11-21',
  },
];
