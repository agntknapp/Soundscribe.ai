'use server';

import { getCustomerId } from '@/billing/utils/get-customer-id';
import { getPaddleInstance } from '@/billing/utils/get-paddle-instance';
import { SubscriptionResponse } from '@/shared/types/api.types';
import { getErrorMessage } from '@/billing/utils/data-helpers';

export async function getSubscriptions(): Promise<SubscriptionResponse> {
  try {
    const customerId = await getCustomerId();
    if (customerId) {
      const subscriptionCollection = getPaddleInstance().subscriptions.list({ customerId: [customerId], perPage: 20 });
      const subscriptions = await subscriptionCollection.next();
      return {
        data: subscriptions,
        hasMore: subscriptionCollection.hasMore,
        totalRecords: subscriptionCollection.estimatedTotal,
      };
    }
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
  } catch (e) {
    return getErrorMessage();
  }
  return getErrorMessage();
}
