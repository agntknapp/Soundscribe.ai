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
    await requireAuth(req, res);

    // Get customer ID
    const customerId = await getCustomerId();

    if (!customerId) {
      return res.status(400).json({ error: 'No customer ID found' });
    }

    // Create customer portal session
    const paddle = getPaddleInstance();
    const portalSession = await paddle.customers.createAuthenticationToken(customerId);

    // Build portal URL
    const portalUrl = `https://${process.env.NEXT_PUBLIC_PADDLE_ENV === 'sandbox' ? 'sandbox-' : ''}vendors.paddle.com/authentication/${portalSession.customerAuthenticationToken}`;

    return res.status(200).json({ url: portalUrl });
  } catch (error) {
    console.error('Error creating customer portal session:', error);
    return res.status(500).json({ error: 'Failed to create portal session' });
  }
}
