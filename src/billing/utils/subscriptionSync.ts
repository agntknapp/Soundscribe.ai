// Sync subscription state between Paddle and Supabase

export async function syncSubscription(userId: string, status: string) {
  // Intentionally fail fast to avoid silent no-ops in billing flows.
  // Implement this to call the Supabase client (or other DB) to persist subscription status.
  throw new Error('NotImplemented: syncSubscription - implement Supabase update (see ISSUE-<number>)');
}
