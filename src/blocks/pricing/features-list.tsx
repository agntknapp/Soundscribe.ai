import { Tier } from '@/common/constants/pricing-tier';
import { CircleCheck } from 'lucide-react';

interface Props {
  tier: Tier;
}

export function FeaturesList({ tier }: Props) {
  return (
    <ul className="px-8 pb-8 flex flex-col gap-3 border-t pt-6">
      {tier.features.map((feature: string) => (
        <li key={feature} className="flex gap-3 items-start">
          <CircleCheck className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
          <span className="text-sm text-foreground">{feature}</span>
        </li>
      ))}
    </ul>
  );
}
