import { Tier } from '@/common/constants/pricing-tier';
import Image from 'next/image';
import { cn } from '@/lib/utils';

interface Props {
  tier: Tier;
}

export function PriceTitle({ tier }: Props) {
  const { name, featured, icon } = tier;
  return (
    <div className="flex justify-between items-start">
      <div className="flex items-center gap-3">
        <Image src={icon} height={40} width={40} alt={name} className="rounded-lg" />
        <h3 className="text-xl font-semibold text-foreground">{name}</h3>
      </div>
      {featured && (
        <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
          Popular
        </span>
      )}
    </div>
  );
}
