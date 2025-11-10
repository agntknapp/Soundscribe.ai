import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import { createClient } from '@/auth/client';
import { Button } from '@/frontend/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/frontend/components/ui/card';
import { Skeleton } from '@/frontend/components/ui/skeleton';
import Link from 'next/link';
import type { Subscription } from '@paddle/paddle-node-sdk';

interface SubscriptionResponse {
  data: Subscription[];
  hasMore: boolean;
  totalRecords: number;
}

export default function DashboardPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<any>(null);
  const [subscriptions, setSubscriptions] = useState<Subscription[]>([]);
  const supabase = createClient();

  useEffect(() => {
    // Check authentication
    const checkAuth = async () => {
      if (!supabase) {
        router.push('/login');
        return;
      }

      const {
        data: { session },
      } = await supabase.auth.getSession();

      if (!session) {
        router.push('/login');
        return;
      }

      setUser(session.user);

      // Fetch subscriptions
      try {
        const response = await fetch('/api/subscriptions');
        if (response.ok) {
          const data: SubscriptionResponse = await response.json();
          setSubscriptions(data.data);
        }
      } catch (error) {
        console.error('Error fetching subscriptions:', error);
      } finally {
        setLoading(false);
      }
    };

    checkAuth();
  }, [router, supabase]);

  const handleSignOut = async () => {
    if (supabase) {
      await supabase.auth.signOut();
      router.push('/');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <header className="border-b">
          <div className="container mx-auto px-4 py-4">
            <Skeleton className="h-8 w-32" />
          </div>
        </header>
        <main className="container mx-auto px-4 py-8">
          <Skeleton className="h-96 w-full" />
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="text-2xl font-bold">
            Soundscribe
          </Link>
          <nav className="flex items-center gap-4">
            <span className="text-sm text-muted-foreground">{user?.email}</span>
            <Button variant="ghost" size="sm" onClick={handleSignOut}>
              Sign out
            </Button>
          </nav>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-2">Dashboard</h1>
            <p className="text-muted-foreground">Manage your subscriptions and account settings</p>
          </div>

          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Subscriptions</CardTitle>
                <CardDescription>
                  {subscriptions.length === 0
                    ? 'You have no active subscriptions'
                    : `You have ${subscriptions.length} active subscription${subscriptions.length > 1 ? 's' : ''}`}
                </CardDescription>
              </CardHeader>
              <CardContent>
                {subscriptions.length === 0 ? (
                  <div className="text-center py-8">
                    <p className="text-muted-foreground mb-4">
                      Get started with a subscription to unlock Soundscribe features
                    </p>
                    <Link href="/pricing">
                      <Button>View pricing</Button>
                    </Link>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {subscriptions.map((subscription) => (
                      <div
                        key={subscription.id}
                        className="flex items-center justify-between p-4 border rounded-lg"
                      >
                        <div>
                          <p className="font-medium">
                            {subscription.items?.[0]?.price?.description || 'Subscription'}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            Status: {subscription.status}
                          </p>
                          {subscription.currentBillingPeriod && (
                            <p className="text-sm text-muted-foreground">
                              Next billing: {new Date(subscription.currentBillingPeriod.endsAt).toLocaleDateString()}
                            </p>
                          )}
                        </div>
                        <Button variant="outline" size="sm" asChild>
                          <a
                            href="#"
                            onClick={async (e) => {
                              e.preventDefault();
                              // Open Paddle customer portal
                              try {
                                const response = await fetch('/api/customer-portal', {
                                  method: 'POST',
                                  headers: { 'Content-Type': 'application/json' },
                                  body: JSON.stringify({ subscriptionId: subscription.id }),
                                });
                                const data = await response.json();
                                if (data.url) {
                                  window.open(data.url, '_blank');
                                }
                              } catch (error) {
                                console.error('Error opening customer portal:', error);
                              }
                            }}
                          >
                            Manage
                          </a>
                        </Button>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Account</CardTitle>
                <CardDescription>Your account information</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div>
                    <p className="text-sm text-muted-foreground">Email</p>
                    <p className="font-medium">{user?.email}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
