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
