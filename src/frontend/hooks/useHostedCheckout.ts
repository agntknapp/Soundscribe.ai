'use client';

import { useState, useEffect } from 'react';
import type { Paddle } from '@paddle/paddle-js';

export function useHostedCheckout() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [paddle, setPaddle] = useState<Paddle | undefined>(undefined);

  // Initialize Paddle SDK on mount
  useEffect(() => {
    const clientToken = process.env.NEXT_PUBLIC_PADDLE_CLIENT_TOKEN;
    const environment = process.env.NEXT_PUBLIC_PADDLE_ENV;

    if (!clientToken || !environment) {
      console.error('Paddle SDK initialization failed: Missing NEXT_PUBLIC_PADDLE_CLIENT_TOKEN or NEXT_PUBLIC_PADDLE_ENV');
      setError('Paddle SDK not configured. Please check environment variables.');
      return;
    }

    // Dynamic import to avoid TypeScript module resolution issues
    import('@paddle/paddle-js')
      .then(({ initializePaddle }) => {
        return initializePaddle({
          token: clientToken,
          environment: environment as 'sandbox' | 'production',
        });
      })
      .then((paddleInstance) => {
        if (paddleInstance) {
          setPaddle(paddleInstance);
        } else {
          console.error('Paddle SDK initialization failed: initializePaddle returned undefined');
          setError('Failed to initialize Paddle SDK');
        }
      })
      .catch((err) => {
        console.error('Paddle SDK initialization error:', err);
        setError('Failed to load Paddle SDK');
      });
  }, []);

  const open = (priceId: string) => {
    // Validate priceId
    if (!priceId || typeof priceId !== 'string' || priceId.trim() === '') {
      const errorMsg = 'Cannot open checkout: priceId is missing or invalid';
      console.error(errorMsg, { priceId });
      setError(errorMsg);
      return;
    }

    // Validate Paddle is initialized
    if (!paddle) {
      const errorMsg = 'Cannot open checkout: Paddle SDK is not initialized yet';
      console.error(errorMsg);
      setError(errorMsg);
      return;
    }

    // Validate Checkout API is available
    if (!paddle.Checkout) {
      const errorMsg = 'Cannot open checkout: Paddle.Checkout is undefined';
      console.error(errorMsg);
      setError(errorMsg);
      return;
    }

    setLoading(true);
    setError(null);

    try {
      // Open Paddle hosted checkout
      paddle.Checkout.open({
        items: [{ priceId }],
      });
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to open checkout';
      console.error('Checkout error:', err);
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return { open, loading, error, isReady: !!paddle };
}
