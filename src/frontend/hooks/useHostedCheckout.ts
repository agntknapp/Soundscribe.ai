'use client';

import { useState } from 'react';

export function useHostedCheckout() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const createCheckout = async (priceId: string, userEmail?: string) => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/checkout/create', {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          priceId,
          quantity: 1,
          ...(userEmail && { userEmail }),
        }),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.details || 'Failed to create checkout');
      }

      const data = await response.json();

      if (data.success && data.checkoutUrl) {
        // Open Paddle hosted checkout in a new tab to preserve the app state
        // Use window.open from a user-initiated click to avoid popup blockers
        try {
          window.open(data.checkoutUrl, '_blank', 'noopener,noreferrer');
        } catch (openErr) {
          // Fallback to navigating the current window if opening a new tab fails
          window.location.href = data.checkoutUrl;
        }
      } else {
        throw new Error('No checkout URL returned');
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to create checkout';
      setError(errorMessage);
      console.error('Checkout error:', err);
    } finally {
      setLoading(false);
    }
  };

  return { createCheckout, loading, error };
}
