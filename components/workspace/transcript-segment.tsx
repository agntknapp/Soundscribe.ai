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
