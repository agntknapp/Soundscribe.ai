import { cn } from '@/lib/utils';

interface Props {
  savingsPercent: number;
}

export function SavingsBadge({ savingsPercent }: Props) {
  return (
    <div
      className={cn(
        'absolute -top-3 right-8',
        'px-3 py-1.5',
        'bg-emerald-500 text-white',
        'rounded-full',
        'shadow-md'
      )}
    >
      <span className="text-xs font-bold tracking-wide">
        SAVE {savingsPercent}%
      </span>
    </div>
  );
}
