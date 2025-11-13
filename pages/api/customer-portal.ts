/// REMOVED_EDGE: export const runtime = 'server';

import type { NextApiRequest, NextApiResponse } from 'next';
import { requireAuth } from '@/auth/pages-router';
import { getPaddleInstance } from '@/billing/utils/get-paddle-instance';
import { getCustomerId } from '@/billing/utils/get-customer-id';

/**
 * Create Paddle customer portal session
 * Opens hosted portal for managing subscriptions
 */
export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    // Ensure user is authenticated
    const session = await requireAuth(req, res);

    // Get customer ID
    const customerId = await getCustomerId(session.user.email);

    if (!customerId) {
      return res.status(400).json({ error: 'No customer ID found' });
    }

    // Create customer portal session
    const paddle = getPaddleInstance();
    const { subscriptionId } = req.body;

    const portalSession = await paddle.customerPortalSessions.create(
      customerId,
      subscriptionId ? [subscriptionId] : []
    );

    // Return portal URLs
    return res.status(200).json({
      url: portalSession.urls?.general?.overview || portalSession.urls?.subscriptions?.[0]?.updateSubscriptionPaymentMethod,
      urls: portalSession.urls
    });
  } catch (error) {
    console.error('Error creating customer portal session:', error);
    return res.status(500).json({ error: 'Failed to create portal session' });
  }
}
