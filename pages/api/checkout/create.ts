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

    // Create Paddle transaction
    const paddle = getPaddleInstance();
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
    return res.status(500).json({
      error: 'Failed to create checkout',
      details: error instanceof Error ? error.message : 'Unknown error',
    });
  }
}
