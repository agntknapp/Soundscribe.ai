'use client';

import { PricingTier } from '@/shared/constants/pricing-tier';
import { IBillingFrequency } from '@/shared/constants/billing-frequency';
import { FeaturesList } from '@/frontend/components/home/pricing/features-list';
import { PriceAmount } from '@/frontend/components/home/pricing/price-amount';
import { cn } from '@/lib/utils';
import { Button } from '@/frontend/components/ui/button';
import { PriceTitle } from '@/frontend/components/home/pricing/price-title';
import { Separator } from '@/frontend/components/ui/separator';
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
    <div className="isolate mx-auto grid grid-cols-1 gap-8 lg:mx-0 lg:max-w-none lg:grid-cols-3 px-4">
      {PricingTier.map((tier) => (
        <div
          key={tier.id}
          className={cn(
            'relative rounded-xl bg-card border transition-all duration-200 flex flex-col',
            tier.featured
              ? 'border-primary shadow-xl scale-[1.02] lg:scale-105'
              : 'border-border shadow-sm hover:shadow-md hover:border-primary/50'
          )}
        >
          {tier.featured && frequency.value === 'month' && <SavingsBadge savingsPercent={47} />}
          <div className="flex flex-col p-8 space-y-6">
            <PriceTitle tier={tier} />
            <PriceAmount
              loading={loading}
              tier={tier}
              priceMap={priceMap}
              value={frequency.value}
              priceSuffix={frequency.priceSuffix}
            />
            <Separator />
            <p className="text-sm text-muted-foreground">{tier.description}</p>
            {!tier.priceId ? (
              <Button className="w-full" variant={tier.featured ? 'default' : 'outline'} size="lg" asChild>
                <Link href="/contact">Contact Us</Link>
              </Button>
            ) : (
              <Button
                className="w-full"
                variant={tier.featured ? 'default' : 'outline'}
                size="lg"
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
