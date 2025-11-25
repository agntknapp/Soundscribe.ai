import { Play, Pause, SkipBack, SkipForward, Volume2, Maximize } from 'lucide-react';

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
}

export function PlayerControls({ isPlaying, onPlayPause, duration, currentTime }: PlayerControlsProps) {
  const progress = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <div className="absolute bottom-0 left-0 right-0 h-14 bg-gradient-to-t from-background to-transparent flex flex-col justify-end px-4 pb-3 gap-2 border-t border-border backdrop-blur-[1px]">
      <div className="relative h-1 bg-muted/50 rounded-full cursor-pointer group">
         <div
            className="absolute top-0 left-0 h-full bg-primary rounded-full"
            style={{ width: `${progress}%` }}
         ></div>
         <div
            className="absolute top-1/2 -translate-y-1/2 h-3 w-3 bg-foreground rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity"
            style={{ left: `${progress}%` }}
         ></div>
      </div>

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button onClick={onPlayPause} className="h-8 w-8 rounded-full bg-foreground text-background flex items-center justify-center hover:bg-foreground/90 transition-colors">
            {isPlaying ? <Pause size={16} fill="currentColor" /> : <Play size={16} fill="currentColor" className="ml-0.5" />}
          </button>
          <div className="flex items-center gap-3 text-muted-foreground">
             <SkipBack size={16} className="hover:text-foreground cursor-pointer" />
             <SkipForward size={16} className="hover:text-foreground cursor-pointer" />
          </div>
          <span className="text-xs font-mono text-muted-foreground ml-2">
            {formatTime(currentTime)} <span className="text-muted-foreground/50">/</span> {formatTime(duration)}
          </span>
        </div>

        <div className="flex items-center gap-3 text-muted-foreground">
          <button className="text-xs font-medium hover:text-foreground px-2 py-1 rounded bg-muted/50">1x</button>
          <Volume2 size={16} className="hover:text-foreground cursor-pointer" />
          <Maximize size={16} className="hover:text-foreground cursor-pointer" />
        </div>
      </div>
    </div>
  );
}
