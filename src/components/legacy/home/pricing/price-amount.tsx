import { Tier } from '@/shared/constants/pricing-tier';
import { cn } from '@/lib/utils';
import { Skeleton } from '@/frontend/components/ui/skeleton';

interface Props {
  loading: boolean;
  tier: Tier;
  priceMap: Record<string, string>;
  value: 'month' | 'year';
  priceSuffix: string;
}

export function PriceAmount({ loading, priceMap, priceSuffix, tier, value }: Props) {
  const priceIdForValue = tier.priceId?.[value];
  const price = priceIdForValue ? priceMap[priceIdForValue] ?? null : null;
  const yearlyPriceId = tier.priceId?.['year'];
  const yearlyPrice = yearlyPriceId ? priceMap[yearlyPriceId] ?? null : null;

  // For annual plans, show monthly rate (annual ÷ 12)
  let displayPrice = '';
  if (value === 'year' && yearlyPrice) {
    const parsed = parseFloat(yearlyPrice.replace(/[^0-9.]/g, ''));
    displayPrice = !isNaN(parsed) ? String(Math.round(parsed / 12)) : '';
  } else if (price) {
    const parsed = parseFloat(price.replace(/[^0-9.]/g, ''));
    displayPrice = !isNaN(parsed) ? String(Math.round(parsed)) : '';
  }

  const billingDetails = value === 'year' && yearlyPrice
    ? `$${yearlyPrice.replace(/[^0-9.]/g, '')} billed yearly`
    : priceSuffix;

  return (
    <div className="mt-6 flex flex-col px-8">
      {loading ? (
        <Skeleton className="h-[96px] w-full bg-border" />
      ) : tier.priceId && price && displayPrice ? (
        <>
          <div className={cn('text-[80px] leading-[96px] tracking-[-1.6px] font-medium')}>
            ${displayPrice}
          </div>
          <div className={cn('font-medium leading-[24px] text-[16px]')}>{priceSuffix}</div>
          {value === 'year' && yearlyPrice && (
            <div className={cn('font-normal leading-[16px] text-[12px] text-muted-foreground')}>
              {billingDetails}
            </div>
          )}
        </>
      ) : (
        <div className={cn('text-[48px] leading-[58px] tracking-[-1px] font-medium')}>
          Custom
        </div>
      )}
    </div>
  );
}

