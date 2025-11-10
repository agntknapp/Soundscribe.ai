'use client';

import { PricingTier } from '@/constants/pricing-tier';
import { IBillingFrequency } from '@/constants/billing-frequency';
import { FeaturesList } from '@/components/home/pricing/features-list';
import { PriceAmount } from '@/components/home/pricing/price-amount';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { PriceTitle } from '@/components/home/pricing/price-title';
import { Separator } from '@/components/ui/separator';
import { FeaturedCardGradient } from '@/components/gradients/featured-card-gradient';
import { SavingsBadge } from '@/components/home/pricing/savings-badge';
import Link from 'next/link';
import { useHostedCheckout } from '@/hooks/useHostedCheckout';

interface Props {
  loading: boolean;
  frequency: IBillingFrequency;
  priceMap: Record<string, string>;
}

export function PriceCards({ loading, frequency, priceMap }: Props) {
  const { createCheckout, loading: checkoutLoading } = useHostedCheckout();

  const handleGetStarted = (priceId: string) => {
    // Create hosted checkout session via API
    createCheckout(priceId);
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
                disabled={checkoutLoading}
              >
                {checkoutLoading ? 'Loading...' : 'Get started'}
              </Button>
            )}
          </div>
          <FeaturesList tier={tier} />
        </div>
      ))}
    </div>
  );
}
