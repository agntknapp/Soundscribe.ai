'use client';

import { Cloud, Video } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { PlayerControls } from './player-controls';
import { TranscriptSegmentItem } from './transcript-segment';
import { MOCK_TRANSCRIPT } from '@/lib/mock-data'; // ⚠️ TODO: Replace with real props data
import { TranscriptionFile } from '@/lib/types';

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
      <div className="flex-1 flex flex-col items-center justify-center text-zinc-500 bg-zinc-950">
        <div className="h-20 w-20 rounded-2xl bg-zinc-900 flex items-center justify-center mb-6 border border-zinc-800">
          <Cloud size={32} className="text-zinc-600" />
        </div>
        <h3 className="text-xl font-semibold text-zinc-300 mb-2">No file selected</h3>
        <p className="text-sm max-w-xs text-center mb-8 text-zinc-400">Select a file from the library or upload a new recording to get started.</p>
        <Button variant="outline" className="border-zinc-700 text-zinc-300 hover:text-white">Open Library</Button>
      </div>
    );
  }

  if (file.status === 'processing') {
    return (
      <div className="flex-1 flex flex-col items-center justify-center bg-zinc-950 text-center">
        <div className="relative h-24 w-24 mb-8">
          <div className="absolute inset-0 rounded-full border-4 border-zinc-800"></div>
          <div className="absolute inset-0 rounded-full border-4 border-indigo-500 border-t-transparent animate-spin"></div>
          <div className="absolute inset-0 flex items-center justify-center text-sm font-bold text-white">
            {file.progress || 0}%
          </div>
        </div>
        <h2 className="text-xl font-medium text-white mb-2">Transcribing {file.name}...</h2>
        <p className="text-zinc-400 text-sm mb-8">This usually takes about {Math.ceil(file.duration / 60 / 2)} minutes.</p>
        <Button variant="secondary">Cancel</Button>
      </div>
    );
  }

  // Completed State
  const isVideo = file.type === 'video';
  const playerHeight = isVideo ? 'h-[50%]' : 'h-[30%]';

  return (
    <div className="flex flex-col h-full bg-zinc-950 relative">
      {/* PLAYER SECTION */}
      {/* ⚠️ TODO (Code): Replace these divs with <ReactPlayer> */}
      <div className={`${playerHeight} bg-black relative border-b border-zinc-800 flex flex-col transition-all duration-300`}>
        {isVideo ? (
          <div className="w-full h-full flex items-center justify-center relative group overflow-hidden">
            {/* Placeholder Video Visual */}
            <img src="/api/placeholder/800/450" alt="Video" className="h-full w-full object-cover opacity-50" />
            <div className="absolute inset-0 flex items-center justify-center bg-black/20 backdrop-blur-[2px]">
               <span className="flex flex-col items-center gap-2 text-zinc-500">
                  <Video size={48} className="opacity-50" />
               </span>
            </div>
            {/* Mock Caption Overlay */}
            <div className="absolute bottom-20 left-0 right-0 text-center">
              <span className="bg-black/60 text-white px-4 py-2 rounded-lg text-lg font-medium backdrop-blur-sm">
                Welcome to the future of sound.
              </span>
            </div>
          </div>
        ) : (
          <div className="w-full h-full flex items-center justify-center px-12 bg-zinc-925">
             {/* Waveform Visual */}
             <div className="flex items-end justify-center gap-0.5 h-24 w-full opacity-80">
                {[...Array(60)].map((_, i) => {
                   const height = Math.sin(i * 0.2) * 40 + 50 + Math.random() * 30;
                   const isActive = (i / 60) * file.duration < currentTime;
                   return (
                     <div 
                        key={i} 
                        className={`w-1.5 rounded-full transition-all duration-200 ${isActive ? 'bg-indigo-500' : 'bg-zinc-700'}`} 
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

      {/* TRANSCRIPT SECTION */}
      <div className="flex-1 overflow-y-auto bg-zinc-950 scroll-smooth">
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
