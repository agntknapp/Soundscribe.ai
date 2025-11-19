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

// Radial gradient background component for featured tier
function FeaturedCardGradient() {
  return (
    <div className="absolute inset-0 -z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-xl"
      style={{
        background: 'radial-gradient(circle at 100% 0%, rgba(120, 119, 198, 0.2) 0%, transparent 50%)',
      }}
    />
  );
}

// Grid pattern background component for enterprise tier
function GridPattern() {
  return (
    <div className="absolute inset-0 -z-10 rounded-xl opacity-0 group-hover:opacity-50 transition-opacity duration-500"
      style={{
        backgroundImage: `linear-gradient(to right, rgba(120, 119, 198, 0.1) 1px, transparent 1px), linear-gradient(to bottom, rgba(120, 119, 198, 0.1) 1px, transparent 1px)`,
        backgroundSize: '40px 40px',
      }}
    />
  );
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
            'group relative rounded-2xl bg-card border overflow-hidden transition-all duration-300 flex flex-col',
            tier.featured
              ? 'border-primary/40 shadow-[0_20px_40px_rgba(120,119,198,0.15)] scale-[1.02] lg:scale-105 hover:shadow-[0_25px_50px_rgba(120,119,198,0.25)] hover:border-primary/60'
              : 'border-border shadow-[0_1px_3px_rgba(0,0,0,0.1)] hover:shadow-[0_10px_25px_rgba(0,0,0,0.1)] hover:border-primary/40 hover:-translate-y-1'
          )}
        >
          {/* Background effects */}
          {tier.featured && <FeaturedCardGradient />}
          {tier.id === 'advanced' && <GridPattern />}

          {tier.featured && frequency.value === 'month' && <SavingsBadge savingsPercent={47} />}

          <div className="relative flex flex-col p-8 space-y-6 flex-grow">
            <PriceTitle tier={tier} />
            <PriceAmount
              loading={loading}
              tier={tier}
              priceMap={priceMap}
              value={frequency.value}
              priceSuffix={frequency.priceSuffix}
            />
            <Separator className={tier.featured ? 'bg-primary/20' : ''} />
            <p className="text-sm text-muted-foreground leading-relaxed">{tier.description}</p>
            <div className="mt-2 flex-grow" />
            {!tier.priceId ? (
              <Button
                className={cn(
                  'w-full transition-all duration-200',
                  tier.featured && 'shadow-lg hover:shadow-xl'
                )}
                variant={tier.featured ? 'default' : 'outline'}
                size="lg"
                asChild
              >
                <Link href="/contact">Contact Us</Link>
              </Button>
            ) : (
              <Button
                className={cn(
                  'w-full transition-all duration-200',
                  tier.featured && 'shadow-lg hover:shadow-xl'
                )}
                variant={tier.featured ? 'default' : 'outline'}
                size="lg"
                onClick={() => handleGetStarted(tier.priceId![frequency.value])}
                disabled={checkoutLoading || !isReady}
              >
                {checkoutLoading ? 'Loading...' : !isReady ? 'Initializing...' : 'Get started'}
              </Button>
            )}
          </div>

          <div className="relative border-t border-border/50">
            <FeaturesList tier={tier} />
          </div>
        </div>
      ))}
    </div>
  );
}
