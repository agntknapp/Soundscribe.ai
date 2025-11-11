'use client';

import { PricingTier } from '@/shared/constants/pricing-tier';
import { IBillingFrequency } from '@/shared/constants/billing-frequency';
import { FeaturesList } from '@/frontend/components/home/pricing/features-list';
import { PriceAmount } from '@/frontend/components/home/pricing/price-amount';
import { cn } from '@/lib/utils';
import { Button } from '@/frontend/components/ui/button';
import { PriceTitle } from '@/frontend/components/home/pricing/price-title';
import { Separator } from '@/frontend/components/ui/separator';
import { FeaturedCardGradient } from '@/frontend/components/gradients/featured-card-gradient';
import { SavingsBadge } from '@/frontend/components/home/pricing/savings-badge';
import Link from 'next/link';
import { useHostedCheckout } from '@/frontend/hooks/useHostedCheckout';

interface Props {
  loading: boolean;
  frequency: IBillingFrequency;
  priceMap: Record<string, string>;
}

export function PriceCards({ loading, frequency, priceMap }: Props) {
  const { open, loading: checkoutLoading, isReady } = useHostedCheckout();

  const handleGetStarted = (priceId: string) => {
    // Open Paddle hosted checkout with the selected price ID
    open(priceId);
  };

  return (
    <div className="isolate mx-auto grid grid-cols-1 gap-8 lg:mx-0 lg:max-w-none lg:grid-cols-3">
      {PricingTier.map((tier) => (
        <div key={tier.id} className={cn('relative rounded-lg bg-background/70 backdrop-blur-[6px] overflow-hidden')}>
          {tier.featured && frequency.value === 'month' && <SavingsBadge savingsPercent={47} />}
          <div className={cn('flex gap-5 flex-col rounded-lg rounded-b-none pricing-card-border')}>
            {tier.featured && <FeaturedCardGradient />}
            <PriceTitle tier={tier} />
            <PriceAmount
              loading={loading}
              tier={tier}
              priceMap={priceMap}
              value={frequency.value}
              priceSuffix={frequency.priceSuffix}
            />
            <div className={'px-8'}>
              <Separator className={'bg-border'} />
            </div>
            <div className={'px-8 text-[16px] leading-[24px]'}>{tier.description}</div>
          </div>
          <div className={'px-8 mt-8'}>
            {!tier.priceId ? (
              <Button className={'w-full'} variant={'secondary'} asChild>
                <Link href="/contact">Contact Us</Link>
              </Button>
            ) : (
              <Button
                className={'w-full'}
                variant={'secondary'}
                onClick={() => handleGetStarted(tier.priceId![frequency.value])}
                disabled={checkoutLoading || !isReady}
              >
                {checkoutLoading ? 'Loading...' : !isReady ? 'Initializing...' : 'Get started'}
              </Button>
            )}
          </div>
          <FeaturesList tier={tier} />
        </div>
      ))}
    </div>
  );
}
