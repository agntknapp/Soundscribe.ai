import { useState } from 'react';
import { Search, Upload } from 'lucide-react';
import { Button } from '@/shared/ui/button';
import { Progress } from '@/shared/ui/progress';
import { FileListItem } from './file-list-item';
import type { TranscriptionFile } from '@/shared/types';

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
    <div className="flex flex-col h-full bg-background border-r border-border w-full">
      <div className="p-4 border-b border-border space-y-3">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={14} />
          <input
            type="text"
            placeholder="Search files..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full h-9 bg-muted border border-border rounded-md pl-9 pr-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 transition-colors"
          />
        </div>
        <Button variant="default" className="w-full gap-2 bg-primary hover:bg-primary/90" onClick={onUpload}>
          <Upload size={14} />
          <span>Upload New</span>
        </Button>
      </div>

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

      <div className="p-4 bg-muted/30 border-t border-border">
        <div className="flex justify-between items-end mb-2">
          <div>
            <p className="text-[10px] uppercase font-bold text-muted-foreground tracking-wider">{tier} Plan</p>
            <p className="text-xs text-foreground mt-0.5">{minutesUsed} of {minutesLimit} mins used</p>
          </div>
          <Button variant="outline" size="sm" className="text-[10px] h-6 border-primary/30 text-primary hover:bg-primary/10">
            Upgrade
          </Button>
        </div>
        <Progress value={usagePercentage} className="h-1.5 bg-muted" />
      </div>
    </div>
  );
}
