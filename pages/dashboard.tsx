import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import { createClient } from '@/auth/client';
import { Button } from '@/frontend/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/frontend/components/ui/card';
import { Skeleton } from '@/frontend/components/ui/skeleton';
import { Badge } from '@/frontend/components/ui/badge';
import Link from 'next/link';
import type { Subscription } from '@paddle/paddle-node-sdk';

interface SubscriptionResponse {
  data: Subscription[];
  hasMore: boolean;
  totalRecords: number;
}

const getStatusVariant = (status: string): 'success' | 'warning' | 'destructive' | 'secondary' => {
  switch (status) {
    case 'active':
      return 'success';
    case 'trialing':
      return 'warning';
    case 'past_due':
    case 'paused':
      return 'warning';
    case 'canceled':
      return 'destructive';
    default:
      return 'secondary';
  }
};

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
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-6 lg:px-8 py-4 flex items-center justify-between">
          <Link href="/" className="text-2xl font-bold text-foreground hover:text-primary transition-colors">
            Soundscribe
          </Link>
          <nav className="flex items-center gap-4">
            <span className="text-sm text-muted-foreground hidden sm:inline">{user?.email}</span>
            <Button variant="outline" size="sm" onClick={handleSignOut}>
              Sign out
            </Button>
          </nav>
        </div>
      </header>

      <main className="container mx-auto px-6 lg:px-8 py-12">
        <div className="max-w-5xl mx-auto">
          <div className="mb-10">
            <h1 className="text-4xl font-bold mb-3 text-foreground">Dashboard</h1>
            <p className="text-lg text-muted-foreground">Manage your subscriptions and account settings</p>
          </div>

          <div className="flex items-center gap-2 mb-6 border-b">
            <Link href="/dashboard">
              <Button variant="ghost" className="border-b-2 border-primary rounded-none">
                Overview
              </Button>
            </Link>
            <Link href="/dashboard/billing">
              <Button variant="ghost" className="rounded-none">
                Billing History
              </Button>
            </Link>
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
                        className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 border rounded-lg hover:border-primary/50 transition-colors"
                      >
                        <div className="flex-1 space-y-2">
                          <div className="flex items-center gap-2 flex-wrap">
                            <p className="font-semibold text-foreground">
                              {subscription.items?.[0]?.price?.description || 'Subscription'}
                            </p>
                            <Badge variant={getStatusVariant(subscription.status)}>
                              {subscription.status}
                            </Badge>
                          </div>
                          {subscription.currentBillingPeriod && (
                            <p className="text-sm text-muted-foreground">
                              Next billing: {new Date(subscription.currentBillingPeriod.endsAt).toLocaleDateString()}
                            </p>
                          )}
                        </div>
                        <Button variant="outline" size="sm" asChild className="sm:w-auto w-full">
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
