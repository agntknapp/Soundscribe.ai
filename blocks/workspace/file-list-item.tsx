import { FileAudio, FileVideo } from 'lucide-react';
import { TranscriptionFile } from '@/shared/types';

const formatTime = (seconds: number) => {
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
};

interface FileListItemProps {
  file: TranscriptionFile;
  isActive: boolean;
  onClick: () => void;
}

export function FileListItem({ file, isActive, onClick }: FileListItemProps) {
  const statusColors: Record<string, string> = {
    completed: 'text-success',
    processing: 'text-accent',
    failed: 'text-destructive',
    error: 'text-destructive',
    idle: 'text-muted-foreground'
  };

  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center gap-3 p-3 rounded-lg transition-all text-left group ${
        isActive
          ? 'bg-muted border-l-2 border-primary shadow-md'
          : 'hover:bg-muted/50 border-l-2 border-transparent'
      }`}
    >
      <div className={`h-10 w-10 rounded-lg flex items-center justify-center ${isActive ? 'bg-primary/20 text-primary' : 'bg-muted text-muted-foreground group-hover:bg-muted group-hover:text-foreground'}`}>
        {file.type === 'video' ? <FileVideo size={18} /> : <FileAudio size={18} />}
      </div>
      <div className="flex-1 min-w-0">
        <h4 className={`text-sm font-medium truncate ${isActive ? 'text-foreground' : 'text-muted-foreground group-hover:text-foreground'}`}>
          {file.name}
        </h4>
        <div className="flex items-center gap-2 mt-1">
          <span className={`text-[10px] font-medium capitalize ${statusColors[file.status]}`}>
            {file.status}
          </span>
          <span className="text-[10px] text-muted-foreground/50">•</span>
          <span className="text-[10px] text-muted-foreground">{formatTime(file.duration)}</span>
        </div>
      </div>
    </button>
  );
}
