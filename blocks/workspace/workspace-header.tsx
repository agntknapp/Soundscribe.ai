import { Settings, Menu } from 'lucide-react';
import { Button } from '@/shared/ui/button';
import { Progress } from '@/shared/ui/progress';
import { User } from '@/shared/types';

interface WorkspaceHeaderProps {
  user: User;
  onToggleSidebar: () => void;
  currentFileName?: string;
}

export function WorkspaceHeader({ user, onToggleSidebar, currentFileName }: WorkspaceHeaderProps) {
  const usagePercentage = Math.min(((user.minutes_used ?? 0) / (user.minutes_limit ?? 60)) * 100, 100);

  return (
    <header className="h-14 border-b border-border bg-background flex items-center justify-between px-4 flex-shrink-0 z-20 sticky top-0">
      <div className="flex items-center gap-4">
        <button className="md:hidden text-muted-foreground" onClick={onToggleSidebar}>
          <Menu size={20} />
        </button>

        <div className="flex items-center gap-2.5">
          <div className="h-7 w-7 rounded-lg bg-gradient-to-br from-primary to-primary/80 flex items-center justify-center shadow-lg shadow-primary/20 border border-primary/30">
            <span className="font-bold text-primary-foreground text-sm">S</span>
          </div>
          <span className="font-bold tracking-tight text-lg hidden sm:inline-block text-foreground">Soundscribe.</span>
        </div>
      </div>

      <div className="hidden md:flex items-center gap-6">
        <div className="flex items-center gap-2 px-3 py-1.5 bg-muted/50 rounded-full border border-border">
          <span className="text-[10px] font-semibold text-primary uppercase tracking-wider">Workspace</span>
          <span className="text-muted-foreground/50 text-[10px]">/</span>
          <span className="text-xs text-foreground truncate max-w-[150px]">{currentFileName || "Untitled"}</span>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <div className="hidden md:flex flex-col items-end mr-2">
          <div className="flex items-center gap-2 text-[10px] text-muted-foreground mb-0.5">
            <span className="capitalize">{user.tier ?? 'free'} Tier</span>
            <span className="text-muted-foreground/50">•</span>
            <span>{user.minutes_used ?? 0}/{user.minutes_limit ?? 60} min</span>
          </div>
          <div className="w-24">
            <Progress value={usagePercentage} className="h-1 bg-muted" />
          </div>
        </div>

        <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground hidden sm:flex">
          <Settings size={18} />
        </Button>
        <div className="h-8 w-8 rounded-full bg-gradient-to-tr from-primary to-accent border-2 border-muted shadow-lg cursor-pointer" title={user.name ?? 'User'}></div>
      </div>
    </header>
  );
}
