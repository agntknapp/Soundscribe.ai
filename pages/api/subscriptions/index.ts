/// REMOVED_EDGE: export const runtime = 'server';

import type { NextApiRequest, NextApiResponse } from 'next';
import { requireAuth } from '@/auth/pages-router';
import { getPaddleInstance } from '@/billing/utils/get-paddle-instance';
import { getCustomerId } from '@/billing/utils/get-customer-id';

/**
 * Get user's Paddle subscriptions
 * Requires authentication
 */
export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    // Ensure user is authenticated
    const session = await requireAuth(req, res);

    // Get customer ID from Supabase or Paddle
    const customerId = await getCustomerId(session.user.email);

    if (!customerId) {
      return res.status(200).json({
        data: [],
        hasMore: false,
        totalRecords: 0,
      });
    }

    // Fetch subscriptions from Paddle
    const paddle = getPaddleInstance();
    const subscriptionCollection = paddle.subscriptions.list({
      customerId: [customerId],
      perPage: 20,
    });

    const subscriptions = await subscriptionCollection.next();

    return res.status(200).json({
      data: subscriptions,
      hasMore: subscriptionCollection.hasMore,
      totalRecords: subscriptionCollection.estimatedTotal,
    });
  } catch (error) {
    console.error('Error fetching subscriptions:', error);
    return res.status(500).json({ error: 'Failed to fetch subscriptions' });
  }
}
