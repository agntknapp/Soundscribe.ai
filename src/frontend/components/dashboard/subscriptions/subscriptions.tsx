import { SubscriptionDetail } from '@/frontend/components/dashboard/subscriptions/components/subscription-detail';
import { NoSubscriptionView } from '@/frontend/components/dashboard/subscriptions/views/no-subscription-view';
import { MultipleSubscriptionsView } from '@/frontend/components/dashboard/subscriptions/views/multiple-subscriptions-view';
import { SubscriptionErrorView } from '@/frontend/components/dashboard/subscriptions/views/subscription-error-view';
import { getSubscriptions } from '@/billing/utils/get-subscriptions';

export async function Subscriptions() {
  const { data: subscriptions } = await getSubscriptions();

  if (subscriptions) {
    if (subscriptions.length === 0) {
      return <NoSubscriptionView />;
    } else if (subscriptions.length === 1) {
      return <SubscriptionDetail subscriptionId={subscriptions[0].id} />;
    } else {
      return <MultipleSubscriptionsView subscriptions={subscriptions} />;
    }
  } else {
    return <SubscriptionErrorView />;
  }
}
