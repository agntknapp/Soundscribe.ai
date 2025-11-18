#!/bin/bash

# 1. Create Directory Structure
echo "📂 Creating directory structure..."
mkdir -p app/workspace
mkdir -p components/workspace/intelligence-deck
mkdir -p components/ui
mkdir -p lib
mkdir -p hooks

# 2. Create Files

echo "📝 Creating lib/types.ts..."
cat << 'EOF' > lib/types.ts
export interface TranscriptionFile {
  id: string;
  name: string;
  type: 'audio' | 'video';
  duration: number;
  status: 'processing' | 'completed' | 'failed';
  progress?: number;
  created_at: string;
  audio_url?: string;
  video_url?: string;
}

export interface TranscriptSegment {
  id: string;
  timestamp: string;
  start_time: number;
  end_time: number;
  speaker: string;
  speaker_id: string;
  speaker_color: string;
  text: string;
}

export interface Speaker {
  id: string;
  label: string;
  color: string;
  textColor: string;
  percentage: number;
  segments: number;
}

export interface User {
  id: string;
  email: string;
  name: string;
  tier: 'free' | 'pro' | 'enterprise';
  minutes_used: number;
  minutes_limit: number;
}
EOF

echo "📝 Creating lib/mock-data.ts..."
cat << 'EOF' > lib/mock-data.ts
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
EOF

echo "📝 Creating hooks/use-sidebar-state.ts..."
cat << 'EOF' > hooks/use-sidebar-state.ts
'use client';

import { useState, useEffect } from 'react';

export function useSidebarState() {
  // Default to open on larger screens
  const [isOpen, setIsOpen] = useState(true);

  useEffect(() => {
    const handleResize = () => {
      // Auto-collapse on mobile/tablet (< 1024px)
      // Auto-open on desktop (>= 1024px)
      if (window.innerWidth >= 1024) {
        setIsOpen(true);
      } else {
        setIsOpen(false);
      }
    };

    // Set initial state
    handleResize();

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return [isOpen, setIsOpen] as const;
}
EOF

echo "📝 Creating components/workspace/workspace-header.tsx..."
cat << 'EOF' > components/workspace/workspace-header.tsx
'use client';

import { Settings, Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { User } from '@/lib/types';

interface WorkspaceHeaderProps {
  user: User;
  onToggleSidebar: () => void;
  currentFileName?: string;
}

export function WorkspaceHeader({ user, onToggleSidebar, currentFileName }: WorkspaceHeaderProps) {
  const usagePercentage = Math.min((user.minutes_used / user.minutes_limit) * 100, 100);

  return (
    <header className="h-14 border-b border-zinc-800 bg-zinc-950 flex items-center justify-between px-4 flex-shrink-0 z-20">
      <div className="flex items-center gap-4">
        {/* Mobile Menu Trigger */}
        <button className="md:hidden text-zinc-400" onClick={onToggleSidebar}>
          <Menu size={20} />
        </button>
        
        <div className="flex items-center gap-2.5">
          <div className="h-7 w-7 rounded-lg bg-gradient-to-br from-indigo-600 to-indigo-700 flex items-center justify-center shadow-lg shadow-indigo-500/20 border border-indigo-500/30">
            <span className="font-bold text-white text-sm">S</span>
          </div>
          <span className="font-bold tracking-tight text-lg hidden sm:inline-block text-zinc-100">Soundscribe.</span>
        </div>
      </div>

      {/* Center Info (Desktop) */}
      <div className="hidden md:flex items-center gap-6">
         <div className="flex items-center gap-2 px-3 py-1.5 bg-zinc-900/50 rounded-full border border-zinc-800/50">
            <span className="text-[10px] font-semibold text-indigo-400 uppercase tracking-wider">Workspace</span>
            <span className="text-zinc-600 text-[10px]">/</span>
            <span className="text-xs text-zinc-300 truncate max-w-[150px]">{currentFileName || "Untitled"}</span>
         </div>
      </div>

      {/* Right Actions */}
      <div className="flex items-center gap-3">
        <div className="hidden md:flex flex-col items-end mr-2">
           <div className="flex items-center gap-2 text-[10px] text-zinc-400 mb-0.5">
              <span className="capitalize">{user.tier} Tier</span>
              <span className="text-zinc-600">•</span>
              <span>{user.minutes_used}/{user.minutes_limit} min</span>
           </div>
           <div className="w-24">
              <Progress value={usagePercentage} className="h-1 bg-zinc-800" />
           </div>
        </div>
        
        <Button variant="ghost" size="icon" className="text-zinc-400 hover:text-white hidden sm:flex">
           <Settings size={18} />
        </Button>
        {/* ⚠️ TODO (Code): Wire up UserProfile Dropdown */}
        <div className="h-8 w-8 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 border-2 border-zinc-900 shadow-lg cursor-pointer" title={user.name}></div>
      </div>
    </header>
  );
}
EOF

echo "📝 Creating components/workspace/file-list-item.tsx..."
cat << 'EOF' > components/workspace/file-list-item.tsx
'use client';

import { FileAudio, FileVideo } from 'lucide-react';
import { TranscriptionFile } from '@/lib/types';

// Helper function for duration formatting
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
  const statusColors = {
    completed: 'text-emerald-400',
    processing: 'text-amber-400',
    failed: 'text-red-400'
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
EOF

echo "📝 Creating components/workspace/library-sidebar.tsx..."
cat << 'EOF' > components/workspace/library-sidebar.tsx
'use client';

import { useState } from 'react';
import { Search, Upload } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { FileListItem } from './file-list-item';
import type { TranscriptionFile } from '@/lib/types';

interface LibrarySidebarProps {
  files: TranscriptionFile[];
  activeFileId?: string;
  onSelectFile: (file: TranscriptionFile) => void;
  onUpload: () => void;
  minutesUsed: number;
  minutesLimit: number;
  tier: string;
}

export function LibrarySidebar({
  files,
  activeFileId,
  onSelectFile,
  onUpload,
  minutesUsed,
  minutesLimit,
  tier
}: LibrarySidebarProps) {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredFiles = files.filter(file =>
    file.name.toLowerCase().includes(searchQuery.toLowerCase())
  );
  
  const usagePercentage = Math.min((minutesUsed / minutesLimit) * 100, 100);

  return (
    <div className="flex flex-col h-full bg-zinc-950 border-r border-zinc-800 w-full">
      {/* Search & Filter */}
      <div className="p-4 border-b border-zinc-800 space-y-3">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" size={14} />
          <input 
            type="text" 
            placeholder="Search files..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full h-9 bg-zinc-900 border border-zinc-800 rounded-md pl-9 pr-3 text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:border-indigo-500/50 transition-colors"
          />
        </div>
        <Button variant="default" className="w-full gap-2 bg-indigo-600 hover:bg-indigo-500" onClick={onUpload}>
          <Upload size={14} />
          <span>Upload New</span>
        </Button>
      </div>

      {/* File List */}
      <div className="flex-1 overflow-y-auto p-3 space-y-1">
        {filteredFiles.map((file) => (
          <FileListItem 
            key={file.id} 
            file={file} 
            isActive={activeFileId === file.id} 
            onClick={() => onSelectFile(file)}
          />
        ))}
      </div>

      {/* Usage Footer */}
      <div className="p-4 bg-zinc-900/30 border-t border-zinc-800">
        <div className="flex justify-between items-end mb-2">
          <div>
            <p className="text-[10px] uppercase font-bold text-zinc-500 tracking-wider">{tier} Plan</p>
            <p className="text-xs text-zinc-300 mt-0.5">{minutesUsed} of {minutesLimit} mins used</p>
          </div>
          {/* ⚠️ TODO (Code): Wire to Paddle/Billing */}
          <Button variant="outline" size="sm" className="text-[10px] h-6 border-indigo-500/30 text-indigo-400 hover:bg-indigo-500/10">
            Upgrade
          </Button>
        </div>
        <Progress value={usagePercentage} className="h-1.5 bg-zinc-900" />
      </div>
    </div>
  );
}
EOF

echo "📝 Creating components/workspace/player-controls.tsx..."
cat << 'EOF' > components/workspace/player-controls.tsx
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
EOF

echo "📝 Creating components/workspace/transcript-segment.tsx..."
cat << 'EOF' > components/workspace/transcript-segment.tsx
'use client';

import { MoreVertical } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { TranscriptSegment } from '@/lib/types';

interface TranscriptSegmentProps {
  segment: TranscriptSegment;
  isActive: boolean;
  onClick: () => void;
}

export function TranscriptSegmentItem({ segment, isActive, onClick }: TranscriptSegmentProps) {
  return (
    <div 
      className={`group flex gap-6 p-4 rounded-xl transition-all duration-200 ${
        isActive 
          ? 'bg-indigo-500/10 border border-indigo-500/20 shadow-sm' 
          : 'hover:bg-zinc-900 border border-transparent'
      }`}
    >
      {/* Timestamp */}
      <div className="w-16 pt-1 flex-shrink-0">
        <span 
          className={`text-xs font-mono font-medium cursor-pointer hover:underline ${
            isActive ? 'text-indigo-400' : 'text-zinc-500 group-hover:text-zinc-400'
          }`} 
          onClick={onClick}
        >
          {segment.timestamp}
        </span>
      </div>

      {/* Content */}
      <div className="flex-1 space-y-1.5">
        <div className={`text-xs font-bold uppercase tracking-wider ${segment.speaker_color}`}>
          {segment.speaker}
        </div>
        <p className={`text-base leading-relaxed ${isActive ? 'text-zinc-100' : 'text-zinc-300'}`}>
          {segment.text}
        </p>
      </div>
      
      {/* Hover Actions */}
      <div className="w-6 opacity-0 group-hover:opacity-100 transition-opacity pt-1">
         <Button variant="ghost" size="icon" className="h-6 w-6 text-zinc-500 hover:text-zinc-300">
           <MoreVertical size={14} />
         </Button>
      </div>
    </div>
  );
}
EOF

echo "📝 Creating components/workspace/editor-bench.tsx..."
cat << 'EOF' > components/workspace/editor-bench.tsx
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
EOF

echo "📝 Creating components/workspace/upgrade-overlay.tsx..."
cat << 'EOF' > components/workspace/upgrade-overlay.tsx
'use client';

import { Lock, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface UpgradeOverlayProps {
  title: string;
  features: string[];
  buttonText: string;
  tier?: string;
  onUpgrade?: () => void;
}

export function UpgradeOverlay({ title, features, buttonText, tier = "Pro", onUpgrade }: UpgradeOverlayProps) {
  return (
    <div className="flex flex-col items-center justify-center h-full text-center p-6 animate-in zoom-in-95 duration-200">
      <div className="h-12 w-12 rounded-full bg-zinc-900 flex items-center justify-center mb-4 border border-zinc-800">
        <Lock className="h-5 w-5 text-indigo-400" />
      </div>
      <h3 className="text-lg font-semibold text-white mb-2">{title}</h3>
      <p className="text-sm text-zinc-400 mb-6 max-w-[240px]">
        Unlock professional features with the {tier} plan.
      </p>
      
      <div className="space-y-2 w-full max-w-[200px] mb-8 text-left">
        {features.map((feature, i) => (
          <div key={i} className="flex items-center gap-2 text-xs text-zinc-300">
            <Check size={12} className="text-indigo-400" />
            <span>{feature}</span>
          </div>
        ))}
      </div>

      <Button 
        variant="default" 
        className="w-full max-w-[200px] bg-indigo-600 hover:bg-indigo-500 text-white"
        onClick={onUpgrade}
      >
        {buttonText}
      </Button>
    </div>
  );
}
EOF

echo "📝 Creating components/workspace/intelligence-deck/speakers-panel.tsx..."
cat << 'EOF' > components/workspace/intelligence-deck/speakers-panel.tsx
'use client';

import { Download } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Speaker } from '@/lib/types';

interface SpeakersPanelProps {
  speakers: Speaker[];
}

export function SpeakersPanel({ speakers }: SpeakersPanelProps) {
  return (
    <div className="p-4 space-y-6 animate-in fade-in duration-300">
      <div className="flex justify-between items-center">
        <h3 className="text-xs font-bold text-zinc-500 uppercase tracking-wider">Detected Speakers</h3>
        <span className="text-[10px] bg-zinc-800 text-zinc-400 px-1.5 py-0.5 rounded">{speakers.length} found</span>
      </div>
      
      <div className="space-y-4">
        {speakers.map((speaker) => (
          <div key={speaker.id} className="space-y-2">
             <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                   <div className={`h-2 w-2 rounded-full ${speaker.color}`}></div>
                   <input 
                      type="text" 
                      defaultValue={speaker.label} 
                      className="bg-transparent border-none text-sm font-medium text-zinc-200 focus:ring-0 p-0 max-w-[120px]"
                   />
                </div>
                <span className="text-xs text-zinc-500">{speaker.percentage}%</span>
             </div>
             <div className="h-1.5 w-full bg-zinc-900 rounded-full overflow-hidden">
                <div className={`h-full ${speaker.color} opacity-80`} style={{ width: `${speaker.percentage}%` }}></div>
             </div>
             <div className="flex justify-end gap-2 opacity-0 hover:opacity-100 transition-opacity">
                <button className="text-[10px] text-zinc-500 hover:text-zinc-300">Rename</button>
                <button className="text-[10px] text-zinc-500 hover:text-zinc-300">Merge</button>
             </div>
          </div>
        ))}
      </div>

      <Button variant="outline" size="sm" className="w-full gap-2 text-xs border-zinc-800 text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800">
         <Download size={12} /> Export Labels
      </Button>
    </div>
  );
}
EOF

echo "📝 Creating components/workspace/intelligence-deck/captions-panel.tsx..."
cat << 'EOF' > components/workspace/intelligence-deck/captions-panel.tsx
'use client';

import { Type, Palette } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function CaptionsPanel() {
  return (
     <div className="p-4 space-y-6 animate-in fade-in duration-300">
        <div className="space-y-4">
           <h3 className="text-xs font-bold text-zinc-500 uppercase tracking-wider">Style</h3>
           <div className="grid grid-cols-2 gap-2">
              <div className="bg-zinc-900 p-2 rounded border border-zinc-800 flex items-center gap-2 text-zinc-400 cursor-pointer hover:text-white transition-colors">
                 <Type size={14} /> <span className="text-xs">Font</span>
              </div>
              <div className="bg-zinc-900 p-2 rounded border border-zinc-800 flex items-center gap-2 text-zinc-400 cursor-pointer hover:text-white transition-colors">
                 <Palette size={14} /> <span className="text-xs">Color</span>
              </div>
           </div>
        </div>
        <div className="space-y-4">
           <h3 className="text-xs font-bold text-zinc-500 uppercase tracking-wider">Position</h3>
           <div className="flex justify-between bg-zinc-900 p-1 rounded-lg border border-zinc-800">
              {['Top', 'Center', 'Bottom'].map(pos => (
                 <button key={pos} className={`flex-1 text-[10px] py-1.5 rounded-md transition-colors ${pos === 'Bottom' ? 'bg-zinc-700 text-white' : 'text-zinc-500 hover:text-zinc-300'}`}>
                    {pos}
                 </button>
              ))}
           </div>
        </div>
        <div className="pt-4 border-t border-zinc-800">
           <Button className="w-full text-xs bg-indigo-600 hover:bg-indigo-500 text-white">Burn Captions</Button>
        </div>
     </div>
  );
}
EOF

echo "📝 Creating components/workspace/intelligence-deck/translation-panel.tsx..."
cat << 'EOF' > components/workspace/intelligence-deck/translation-panel.tsx
'use client';

export function TranslationPanel() {
  return <div className="p-4 text-zinc-400 text-sm">Translation controls placeholder...</div>;
}
EOF

echo "📝 Creating components/workspace/intelligence-deck/dubbing-panel.tsx..."
cat << 'EOF' > components/workspace/intelligence-deck/dubbing-panel.tsx
'use client';

import { UpgradeOverlay } from '../upgrade-overlay';

export function DubbingPanel() {
  // Dubbing is Enterprise only
  return (
    <UpgradeOverlay 
      title="AI Dubbing" 
      features={['Voice Cloning', 'Multi-speaker support', 'Lip-sync adjustment', 'Studio quality export']} 
      buttonText="Contact Sales" 
      tier="Enterprise" 
    />
  );
}
EOF

echo "📝 Creating components/workspace/intelligence-deck.tsx..."
cat << 'EOF' > components/workspace/intelligence-deck.tsx
'use client';

import { Users, Video, Globe, Mic, Lock } from 'lucide-react';
import { SpeakersPanel } from './intelligence-deck/speakers-panel';
import { CaptionsPanel } from './intelligence-deck/captions-panel';
import { TranslationPanel } from './intelligence-deck/translation-panel';
import { DubbingPanel } from './intelligence-deck/dubbing-panel';
import { UpgradeOverlay } from './upgrade-overlay';
import { MOCK_SPEAKERS } from '@/lib/mock-data';

interface IntelligenceDeckProps {
  activeTab: string;
  onTabChange: (tabId: string) => void;
  userTier: 'free' | 'pro' | 'enterprise';
}

export function IntelligenceDeck({ activeTab, onTabChange, userTier }: IntelligenceDeckProps) {
  const tabs = [
    { id: 'speakers', icon: Users, label: 'Speakers', locked: false },
    { id: 'captions', icon: Video, label: 'Captions', locked: userTier === 'free' },
    { id: 'translate', icon: Globe, label: 'Translate', locked: userTier === 'free' },
    { id: 'dubbing', icon: Mic, label: 'Dubbing', locked: userTier !== 'enterprise' },
  ];

  const renderContent = () => {
    if (activeTab === 'speakers') return <SpeakersPanel speakers={MOCK_SPEAKERS} />;

    if (activeTab === 'captions') {
      if (userTier === 'free') {
        return <UpgradeOverlay title="Caption Editor" features={['Custom fonts & colors', 'Positioning controls', 'Burn-in video export', 'Word-level timing']} buttonText="Upgrade to Pro - $4.99/mo" />;
      }
      return <CaptionsPanel />;
    }

    if (activeTab === 'translate') {
      if (userTier === 'free') return <UpgradeOverlay title="Translation" features={['50+ Languages', 'Dual-language view', 'Export translated subs', 'Context awareness']} buttonText="Upgrade to Pro" />;
      return <TranslationPanel />;
    }

    if (activeTab === 'dubbing') return <DubbingPanel />;
  };

  return (
    <div className="flex flex-col h-full bg-zinc-950 border-l border-zinc-800 w-full">
      {/* Tabs Header */}
      <div className="grid grid-cols-4 border-b border-zinc-800 bg-zinc-950">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className={`
              relative flex flex-col items-center justify-center py-3 gap-1.5 transition-all hover:bg-zinc-900
              ${activeTab === tab.id ? 'bg-zinc-900/50' : ''}
            `}
          >
            <div className="relative">
               <tab.icon size={16} className={`transition-colors ${activeTab === tab.id ? 'text-indigo-400' : 'text-zinc-500'}`} />
               {tab.locked && <Lock className="absolute -top-1.5 -right-2 h-2.5 w-2.5 text-zinc-600" />}
            </div>
            <span className={`text-[9px] font-medium ${activeTab === tab.id ? 'text-indigo-400' : 'text-zinc-500'}`}>
               {tab.label}
            </span>
            {activeTab === tab.id && (
              <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-indigo-500 shadow-[0_-1px_6px_rgba(99,102,241,0.5)]" />
            )}
          </button>
        ))}
      </div>
      
      {/* Content */}
      <div className="flex-1 overflow-y-auto bg-zinc-950">
        {renderContent()}
      </div>
    </div>
  );
}
EOF

echo "📝 Creating app/workspace/page.tsx..."
cat << 'EOF' > app/workspace/page.tsx
'use client';

import { useState, useEffect } from 'react';
import { X } from 'lucide-react';

// Components
import { WorkspaceHeader } from '@/components/workspace/workspace-header';
import { LibrarySidebar } from '@/components/workspace/library-sidebar';
import { EditorBench } from '@/components/workspace/editor-bench';
import { IntelligenceDeck } from '@/components/workspace/intelligence-deck';

// Hooks & Data
import { useSidebarState } from '@/hooks/use-sidebar-state';
import { MOCK_FILES } from '@/lib/mock-data';
import type { TranscriptionFile, User } from '@/lib/types';

export default function WorkspacePage() {
  // ⚠️ TODO (Code): Replace with real Supabase auth & data
  const [user] = useState<User>({ 
    id: '123', 
    email: 'demo@example.com',
    name: 'Alex',
    tier: 'free', 
    minutes_used: 23, 
    minutes_limit: 60 
  });

  // Layout State
  const [sidebarOpen, setSidebarOpen] = useSidebarState();
  const [deckOpen, setDeckOpen] = useState(true);

  // Editor State
  const [activeFile, setActiveFile] = useState<TranscriptionFile | null>(MOCK_FILES[0]);
  const [activeTab, setActiveTab] = useState('speakers');
  const [currentTime, setCurrentTime] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  // Responsive Deck Logic (Hide on mobile initially)
  useEffect(() => {
    if (window.innerWidth < 1024) {
      setDeckOpen(false);
    }
  }, []);

  // Mock Playback Loop (⚠️ TODO (Code): Replace with ReactPlayer callback)
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isPlaying && activeFile) {
      interval = setInterval(() => {
        setCurrentTime(prev => (prev >= activeFile.duration ? 0 : prev + 1));
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isPlaying, activeFile]);

  return (
    <div className="flex flex-col h-screen bg-zinc-950 text-zinc-100 font-sans overflow-hidden selection:bg-indigo-500/30">
      
      <WorkspaceHeader 
        user={user} 
        currentFileName={activeFile?.name}
        onToggleSidebar={() => setSidebarOpen(!sidebarOpen)} 
      />

      <div className="flex flex-1 overflow-hidden relative">
        
        {/* LEFT SIDEBAR (Library) */}
        <aside className={`
          absolute inset-y-0 left-0 z-10 w-64 bg-zinc-950 border-r border-zinc-800 transform transition-transform duration-300 ease-in-out
          md:relative md:translate-x-0
          ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
        `}>
           <LibrarySidebar 
              files={MOCK_FILES} 
              activeFileId={activeFile?.id}
              onSelectFile={(file) => {
                 setActiveFile(file);
                 setCurrentTime(0);
                 setIsPlaying(false);
                 if(window.innerWidth < 768) setSidebarOpen(false);
              }}
              onUpload={() => alert("⚠️ TODO (Code): Wire to Priority 1 Upload")}
              minutesUsed={user.minutes_used}
              minutesLimit={user.minutes_limit}
              tier={user.tier}
           />
        </aside>

        {/* CENTER PANEL (Editor) */}
        <main className="flex-1 flex flex-col min-w-0 bg-zinc-950 relative z-0">
          {/* Mobile: Tabs Toggle */}
          <div className="md:hidden flex items-center justify-between px-4 py-2 border-b border-zinc-800 bg-zinc-900/50">
             <span className="text-xs font-medium text-zinc-400 truncate">{activeFile?.name}</span>
             <button onClick={() => setDeckOpen(true)} className="text-indigo-400 text-xs font-medium">
                AI Insights
             </button>
          </div>

          <EditorBench 
            file={activeFile} 
            currentTime={currentTime}
            isPlaying={isPlaying}
            onPlayPause={() => setIsPlaying(!isPlaying)}
            onTimestampClick={(time) => setCurrentTime(time)}
          />
        </main>

        {/* RIGHT SIDEBAR (Intelligence Deck) */}
        <aside className={`
          absolute inset-y-0 right-0 z-10 w-80 bg-zinc-950 border-l border-zinc-800 transform transition-transform duration-300 ease-in-out shadow-2xl lg:shadow-none
          lg:relative lg:translate-x-0
          ${deckOpen ? 'translate-x-0' : 'translate-x-full'}
        `}>
           {/* Mobile Close Button */}
           <button 
              onClick={() => setDeckOpen(false)} 
              className="lg:hidden absolute top-2 right-2 z-50 p-2 text-zinc-400 hover:text-white bg-zinc-900 rounded-full"
           >
              <X size={16} />
           </button>
           
           <IntelligenceDeck 
              activeTab={activeTab} 
              onTabChange={setActiveTab} 
              userTier={user.tier}
           />
        </aside>

        {/* Overlay for Mobile when sidebars are open */}
        {(sidebarOpen && window.innerWidth < 768) && (
           <div className="absolute inset-0 bg-black/50 z-0" onClick={() => setSidebarOpen(false)}></div>
        )}
      </div>
    </div>
  );
}
EOF

echo "✅ Setup complete! All files generated."