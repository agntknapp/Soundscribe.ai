import { DashboardPageHeader } from '@/frontend/components/dashboard/layout/dashboard-page-header';
import { ErrorContent } from '@/frontend/components/dashboard/layout/error-content';

export function SubscriptionErrorView() {
  return (
    <>
      <DashboardPageHeader pageTitle={'Subscriptions'} />
      <ErrorContent />
    </>
  );
}
