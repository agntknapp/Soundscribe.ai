import type { NextApiRequest, NextApiResponse } from 'next';
import { requireAuth } from '@/auth/pages-router';
import { getCustomerId } from '@/billing/utils/get-customer-id';
import { getTransactions } from '@/lib/paddle/get-transactions';

/**
 * Get user's Paddle transactions
 * Requires authentication
 */
export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    // Ensure user is authenticated
    const session = await requireAuth(req, res);

    // Get customer ID from query or fetch from database
    let customerId = req.query.customerId as string | undefined;

    if (!customerId) {
      customerId = await getCustomerId(session.user.email);
    }

    if (!customerId) {
      return res.status(200).json({
        data: [],
        hasMore: false,
        totalRecords: 0,
      });
    }

    // Get optional query parameters
    const subscriptionId = req.query.subscriptionId as string | undefined;
    const after = req.query.after as string | undefined;

    // Fetch transactions from Paddle
    const result = await getTransactions(customerId, subscriptionId, after);

    if (result.error) {
      return res.status(500).json({
        error: result.error,
        data: [],
        hasMore: false,
        totalRecords: 0,
      });
    }

    return res.status(200).json({
      data: result.data,
      hasMore: result.hasMore,
      totalRecords: result.totalRecords,
    });
  } catch (error) {
    console.error('Error fetching transactions:', error);
    return res.status(500).json({ error: 'Failed to fetch transactions' });
  }
}
