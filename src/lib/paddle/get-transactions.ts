import { Paddle, Transaction } from '@paddle/paddle-node-sdk';
import { getPaddleInstance } from '@/billing/utils/get-paddle-instance';

export interface TransactionsResponse {
  data: Transaction[];
  hasMore: boolean;
  totalRecords: number;
  error?: string;
}

/**
 * Fetch transactions for a customer from Paddle
 * @param customerId - Paddle customer ID
 * @param subscriptionId - Optional subscription ID to filter transactions
 * @param after - Optional cursor for pagination
 * @returns Transactions data with pagination info
 */
export async function getTransactions(
  customerId: string,
  subscriptionId?: string,
  after?: string
): Promise<TransactionsResponse> {
  try {
    // Get Paddle instance with validation
    const paddle: Paddle = getPaddleInstance();

    // Build query parameters
    const queryParams: Record<string, string> = {
      customer_id: customerId,
    };

    if (subscriptionId) {
      queryParams.subscription_id = subscriptionId;
    }

    if (after) {
      queryParams.after = after;
    }

    // Fetch transactions from Paddle
    const transactionCollection = paddle.transactions.list({
      customerId: [customerId],
      ...(subscriptionId && { subscriptionId: [subscriptionId] }),
      ...(after && { after }),
    });

    const transactions = await transactionCollection.next();

    return {
      data: transactions || [],
      hasMore: transactionCollection.hasMore,
      totalRecords: transactionCollection.estimatedTotal || 0,
    };
  } catch (error) {
    console.error('Error fetching transactions:', error);

    // Return error response with empty data
    return {
      data: [],
      hasMore: false,
      totalRecords: 0,
      error: error instanceof Error ? error.message : 'Failed to fetch transactions',
    };
  }
}
