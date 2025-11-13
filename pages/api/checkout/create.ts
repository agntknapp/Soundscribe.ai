/// REMOVED_EDGE: export const runtime = 'server';

import type { NextApiRequest, NextApiResponse } from 'next';
import { getPaddleInstance } from '@/billing/utils/get-paddle-instance';
import { createApiClient } from '@/auth/pages-router';

/**
 * Create Paddle hosted checkout session
 * Creates a transaction and returns the checkout URL
 */
export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { priceId, quantity = 1, userEmail } = req.body;

    if (!priceId) {
      return res.status(400).json({ error: 'Price ID is required' });
    }

    // Try to get user email from session if not provided
    let customerEmail = userEmail;
    if (!customerEmail) {
      try {
        const supabase = createApiClient(req, res);
        const {
          data: { session },
        } = await supabase.auth.getSession();
        if (session?.user?.email) {
          customerEmail = session.user.email;
        }
      } catch (error) {
        // User not logged in, continue without email
        console.log('User not authenticated, checkout will prompt for email');
      }
    }

    // Get Paddle instance with server-side API key
    let paddle;
    try {
      paddle = getPaddleInstance();
    } catch (error) {
      console.error('Failed to initialize Paddle instance:', error);
      return res.status(500).json({
        error: 'Paddle SDK configuration error',
        details: error instanceof Error ? error.message : 'Unknown error',
      });
    }

    // Create Paddle transaction using server-side API
    const transaction = await paddle.transactions.create({
      items: [
        {
          priceId,
          quantity,
        },
      ],
      ...(customerEmail && {
        customData: {
          email: customerEmail,
        },
      }),
      checkoutSettings: {
        successUrl: `${process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'}/checkout/success`,
      },
    });

    if (!transaction.checkout?.url) {
      return res.status(500).json({ error: 'No checkout URL returned from Paddle' });
    }

    return res.status(200).json({
      success: true,
      checkoutUrl: transaction.checkout.url,
      transactionId: transaction.id,
    });
  } catch (error) {
    console.error('Error creating checkout:', error);

    // Provide specific error messages for authentication failures
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';

    if (errorMessage.includes('authentication') || errorMessage.includes('Authentication')) {
      return res.status(401).json({
        error: 'Paddle authentication failed',
        details: 'PADDLE_API_KEY is missing or invalid. Ensure you are using the server-side API Key, not the client token.',
        hint: 'Add PADDLE_API_KEY to your Doppler secrets or .env file',
      });
    }

    return res.status(500).json({
      error: 'Failed to create checkout',
      details: errorMessage,
    });
  }
}
