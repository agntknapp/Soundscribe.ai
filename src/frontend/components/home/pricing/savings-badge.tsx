import { cn } from '@/lib/utils';

interface Props {
  savingsPercent: number;
}

export function SavingsBadge({ savingsPercent }: Props) {
  return (
    <div
      className={cn(
        'absolute top-16 right-8',
        'px-3 py-1.5',
        'bg-gradient-to-r from-emerald-500/20 to-teal-500/20',
        'border border-emerald-500/40',
        'rounded-full',
        'backdrop-blur-sm'
      )}
    >
      <span className={cn('text-xs font-semibold tracking-wide text-emerald-300')}>
        SAVE {savingsPercent}% WITH ANNUAL
      </span>
    </div>
  );
}
