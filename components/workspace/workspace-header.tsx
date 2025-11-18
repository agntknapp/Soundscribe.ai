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
