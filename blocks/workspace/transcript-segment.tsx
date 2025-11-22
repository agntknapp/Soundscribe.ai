import { MoreVertical } from 'lucide-react';
import { Button } from '@/shared/ui/button';
import { TranscriptSegment } from '@/shared/types';

interface TranscriptSegmentProps {
  segment: TranscriptSegment;
  isActive: boolean;
  onClick: () => void;
}

export function TranscriptSegmentItem({ segment, isActive, onClick }: TranscriptSegmentProps) {
  return (
    <div
      className={`group flex gap-6 p-4 rounded-xl transition-all duration-200 ${isActive
          ? 'bg-primary/10 border border-primary/20 shadow-sm'
          : 'hover:bg-muted border border-transparent'
        }`}
    >
      <div className="w-16 pt-1 flex-shrink-0">
        <span
          className={`text-xs font-mono font-medium cursor-pointer hover:underline ${isActive ? 'text-primary' : 'text-muted-foreground group-hover:text-foreground'
            }`}
          onClick={onClick}
        >
          {segment.timestamp}
        </span>
      </div>

      <div className="flex-1 space-y-1.5">
        <div className={`text-xs font-bold uppercase tracking-wider ${segment.speaker_color}`}>
          {segment.speaker}
        </div>
        <p className={`text-base leading-relaxed ${isActive ? 'text-foreground' : 'text-foreground/90'}`}>
          {segment.text}
        </p>
      </div>

      <div className="w-6 opacity-0 group-hover:opacity-100 transition-opacity pt-1">
        <Button variant="ghost" size="icon" className="h-6 w-6 text-muted-foreground hover:text-foreground">
          <MoreVertical size={14} />
        </Button>
      </div>
    </div>
  );
}
