import { FileAudio, FileVideo } from 'lucide-react';
import { TranscriptionFile } from '@/common/types';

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
    completed: 'text-emerald-400',
    processing: 'text-amber-400',
    failed: 'text-red-400',
    error: 'text-red-400',
    idle: 'text-zinc-500'
  };

  return (
    <button 
      onClick={onClick}
      className={`w-full flex items-center gap-3 p-3 rounded-lg transition-all text-left group ${
        isActive 
          ? 'bg-zinc-800 border-l-2 border-indigo-500 shadow-md' 
          : 'hover:bg-zinc-900 border-l-2 border-transparent'
      }`}
    >
      <div className={`h-10 w-10 rounded-lg flex items-center justify-center ${isActive ? 'bg-indigo-500/20 text-indigo-400' : 'bg-zinc-800 text-zinc-500 group-hover:bg-zinc-800 group-hover:text-zinc-400'}`}>
        {file.type === 'video' ? <FileVideo size={18} /> : <FileAudio size={18} />}
      </div>
      <div className="flex-1 min-w-0">
        <h4 className={`text-sm font-medium truncate ${isActive ? 'text-white' : 'text-zinc-400 group-hover:text-zinc-300'}`}>
          {file.name}
        </h4>
        <div className="flex items-center gap-2 mt-1">
          <span className={`text-[10px] font-medium capitalize ${statusColors[file.status]}`}>
            {file.status}
          </span>
          <span className="text-[10px] text-zinc-600">•</span>
          <span className="text-[10px] text-zinc-500">{formatTime(file.duration)}</span>
        </div>
      </div>
    </button>
  );
}
