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
