import { Paddle, PricePreviewParams, PricePreviewResponse } from '@paddle/paddle-js';
import { useEffect, useState } from 'react';
import { PricingTier } from '@/shared/constants/pricing-tier';

export type PaddlePrices = Record<string, string>;

function getLineItems(): PricePreviewParams['items'] {
  const priceId = PricingTier
    .filter((tier) => tier.priceId)
    .map((tier) => [tier.priceId!.month, tier.priceId!.year]);      
  return priceId
    .flat()
    .filter((id) => typeof id === 'string' && id.startsWith('pri_'))
    .map((priceId) => ({ priceId, quantity: 1 }));
}

function getPriceAmounts(prices: PricePreviewResponse) {
  const lineItems = prices?.data?.details?.lineItems || [];
  return lineItems.reduce((acc, item) => {
    if (item?.price?.id && item?.formattedTotals?.total) {
      acc[item.price.id] = item.formattedTotals.total;
    }
    return acc;
  }, {} as PaddlePrices);
}

export function usePaddlePrices(
  paddle: Paddle | undefined,
  country: string,
): { prices: PaddlePrices; loading: boolean } {
  const [prices, setPrices] = useState<PaddlePrices>({});
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    if (!paddle) {
      setLoading(false);
      return;
    }

    const items = getLineItems();
    
    if (items.length === 0) {
      setLoading(false);
      return;
    }

    const paddlePricePreviewRequest: Partial<PricePreviewParams> = {
      items,
      ...(country !== 'OTHERS' && { address: { countryCode: country } }),
    };

    setLoading(true);

    paddle.PricePreview(paddlePricePreviewRequest as PricePreviewParams)
      .then((prices) => {
        setPrices((prevState) => ({ ...prevState, ...getPriceAmounts(prices) }));
        setLoading(false);
      })
      .catch(() => {
        setLoading(false);
      });
  }, [country, paddle]);
  return { prices, loading };
}
