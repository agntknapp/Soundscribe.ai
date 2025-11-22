import { Cloud, Video } from 'lucide-react';
import { Button } from '@/shared/ui/button';
import { PlayerControls } from './player-controls';
import { TranscriptSegmentItem } from './transcript-segment';
import { MOCK_TRANSCRIPT } from '@/lib/mock-data';
import { TranscriptionFile } from '@/shared/types';

interface EditorBenchProps {
  file: TranscriptionFile | null;
  currentTime: number;
  isPlaying: boolean;
  onPlayPause: () => void;
  onTimestampClick: (time: number) => void;
}

export function EditorBench({
  file,
  currentTime,
  isPlaying,
  onPlayPause,
  onTimestampClick
}: EditorBenchProps) {

  if (!file) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center text-muted-foreground bg-background">
        <div className="h-20 w-20 rounded-2xl bg-muted flex items-center justify-center mb-6 border border-border">
          <Cloud size={32} className="text-muted-foreground/50" />
        </div>
        <h3 className="text-xl font-semibold text-foreground mb-2">No file selected</h3>
        <p className="text-sm max-w-xs text-center mb-8 text-muted-foreground">Select a file from the library or upload a new recording to get started.</p>
        <Button variant="outline" className="border-border text-foreground hover:text-foreground">Open Library</Button>
      </div>
    );
  }

  if (file.status === 'processing') {
    return (
      <div className="flex-1 flex flex-col items-center justify-center bg-background text-center">
        <div className="relative h-24 w-24 mb-8">
          <div className="absolute inset-0 rounded-full border-4 border-muted"></div>
          <div className="absolute inset-0 rounded-full border-4 border-primary border-t-transparent animate-spin"></div>
          <div className="absolute inset-0 flex items-center justify-center text-sm font-bold text-foreground">
            {file.progress || 0}%
          </div>
        </div>
        <h2 className="text-xl font-medium text-foreground mb-2">Transcribing {file.name}...</h2>
        <p className="text-muted-foreground text-sm mb-8">This usually takes about {Math.ceil(file.duration / 60 / 2)} minutes.</p>
        <Button variant="secondary">Cancel</Button>
      </div>
    );
  }

  const isVideo = file.type === 'video';
  const playerHeight = isVideo ? 'h-[50%]' : 'h-[30%]';

  return (
    <div className="flex flex-col h-full bg-background relative">
      <div className={`${playerHeight} bg-black relative border-b border-border flex flex-col transition-all duration-300`}>
        {isVideo ? (
          <div className="w-full h-full flex items-center justify-center relative group overflow-hidden">
            <img src="/api/placeholder/800/450" alt="Video" className="h-full w-full object-cover opacity-50" />
            <div className="absolute inset-0 flex items-center justify-center bg-black/20 backdrop-blur-[2px]">
              <span className="flex flex-col items-center gap-2 text-muted-foreground">
                <Video size={48} className="opacity-50" />
              </span>
            </div>
            <div className="absolute bottom-20 left-0 right-0 text-center">
              <span className="bg-black/60 text-foreground px-4 py-2 rounded-lg text-lg font-medium backdrop-blur-sm">
                Welcome to the future of sound.
              </span>
            </div>
          </div>
        ) : (
          <div className="w-full h-full flex items-center justify-center px-12 bg-background">
            <div className="flex items-end justify-center gap-0.5 h-24 w-full opacity-80">
              {[...Array(60)].map((_, i) => {
                const height = Math.sin(i * 0.2) * 40 + 50 + Math.random() * 30;
                const isActive = (i / 60) * file.duration < currentTime;
                return (
                  <div
                    key={i}
                    className={`w-1.5 rounded-full transition-all duration-200 ${isActive ? 'bg-primary' : 'bg-muted'}`}
                    style={{ height: `${height}%` }}
                  ></div>
                );
              })}
            </div>
          </div>
        )}
        <PlayerControls
          isPlaying={isPlaying}
          onPlayPause={onPlayPause}
          duration={file.duration}
          currentTime={currentTime}
        />
      </div>

      <div className="flex-1 overflow-y-auto bg-background scroll-smooth">
        <div className="max-w-4xl mx-auto py-8 px-6 space-y-1">
          {MOCK_TRANSCRIPT.map((segment) => {
            const isActive = currentTime >= segment.start_time && currentTime <= segment.end_time;
            return (
              <TranscriptSegmentItem
                key={segment.id}
                segment={segment}
                isActive={isActive}
                onClick={() => onTimestampClick(segment.start_time)}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
}
