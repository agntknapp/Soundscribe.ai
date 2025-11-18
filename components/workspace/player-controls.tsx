'use client';

import { Play, Pause, SkipBack, SkipForward, Volume2, Maximize } from 'lucide-react';

// Helper
const formatTime = (seconds: number) => {
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
};

interface PlayerControlsProps {
  isPlaying: boolean;
  onPlayPause: () => void;
  duration: number;
  currentTime: number;
  // ⚠️ TODO (Code): Add onSeek prop when connecting to real player
}

export function PlayerControls({ isPlaying, onPlayPause, duration, currentTime }: PlayerControlsProps) {
  const progress = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <div className="absolute bottom-0 left-0 right-0 h-14 bg-gradient-to-t from-zinc-950 to-transparent flex flex-col justify-end px-4 pb-3 gap-2 border-t border-white/5 backdrop-blur-[1px]">
      {/* Scrubber */}
      <div className="relative h-1 bg-zinc-800/50 rounded-full cursor-pointer group">
         <div 
            className="absolute top-0 left-0 h-full bg-indigo-500 rounded-full" 
            style={{ width: `${progress}%` }}
         ></div>
         <div 
            className="absolute top-1/2 -translate-y-1/2 h-3 w-3 bg-white rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity" 
            style={{ left: `${progress}%` }}
         ></div>
      </div>
      
      {/* Buttons */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button onClick={onPlayPause} className="h-8 w-8 rounded-full bg-white text-black flex items-center justify-center hover:bg-zinc-200 transition-colors">
            {isPlaying ? <Pause size={16} fill="currentColor" /> : <Play size={16} fill="currentColor" className="ml-0.5" />}
          </button>
          <div className="flex items-center gap-3 text-zinc-400">
             <SkipBack size={16} className="hover:text-white cursor-pointer" />
             <SkipForward size={16} className="hover:text-white cursor-pointer" />
          </div>
          <span className="text-xs font-mono text-zinc-400 ml-2">
            {formatTime(currentTime)} <span className="text-zinc-600">/</span> {formatTime(duration)}
          </span>
        </div>
        
        <div className="flex items-center gap-3 text-zinc-400">
          <button className="text-xs font-medium hover:text-white px-2 py-1 rounded bg-zinc-800/50">1x</button>
          <Volume2 size={16} className="hover:text-white cursor-pointer" />
          <Maximize size={16} className="hover:text-white cursor-pointer" />
        </div>
      </div>
    </div>
  );
}
