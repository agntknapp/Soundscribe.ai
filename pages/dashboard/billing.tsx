import { GetServerSideProps } from 'next';
import { useState } from 'react';
import { getSSRSession } from '@/auth/pages-router';
import { getCustomerId } from '@/billing/utils/get-customer-id';
import { getTransactions } from '@/lib/paddle/get-transactions';
import { TransactionsTable } from '@/frontend/components/dashboard/transactions-table';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/frontend/components/ui/card';
import { Button } from '@/frontend/components/ui/button';
import Link from 'next/link';
import { Transaction } from '@paddle/paddle-node-sdk';

interface BillingPageProps {
  initialTransactions: Transaction[];
  initialHasMore: boolean;
  customerId: string;
  error?: string;
}

export default function BillingPage({
  initialTransactions,
  initialHasMore,
  customerId,
  error,
}: BillingPageProps) {
  const [transactions, setTransactions] = useState<Transaction[]>(initialTransactions);
  const [hasMore, setHasMore] = useState(initialHasMore);
  const [loading, setLoading] = useState(false);

  const handleLoadMore = async () => {
    if (!hasMore || loading) return;

    setLoading(true);
    try {
      const lastTransaction = transactions[transactions.length - 1];
      const response = await fetch(
        `/api/transactions?customerId=${customerId}&after=${lastTransaction.id}`
      );
      const data = await response.json();

      setTransactions([...transactions, ...data.data]);
      setHasMore(data.hasMore);
    } catch (error) {
      console.error('Error loading more transactions:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-6 lg:px-8 py-4 flex items-center justify-between">
          <Link href="/" className="text-2xl font-bold text-foreground hover:text-primary transition-colors">
            Soundscribe
          </Link>
          <nav className="flex items-center gap-4">
            <Button variant="outline" size="sm" onClick={() => window.location.href = '/api/auth/signout'}>
              Sign out
            </Button>
          </nav>
        </div>
      </header>

      <main className="container mx-auto px-6 lg:px-8 py-12">
        <div className="max-w-5xl mx-auto">
          <div className="mb-10">
            <h1 className="text-4xl font-bold mb-3 text-foreground">Dashboard</h1>
            <p className="text-lg text-muted-foreground">View all your transactions and payment history</p>
          </div>

          <div className="flex items-center gap-2 mb-6 border-b">
            <Link href="/dashboard">
              <Button variant="ghost" className="rounded-none">
                Overview
              </Button>
            </Link>
            <Link href="/dashboard/billing">
              <Button variant="ghost" className="border-b-2 border-primary rounded-none">
                Billing History
              </Button>
            </Link>
          </div>

          {error ? (
            <Card>
              <CardHeader>
                <CardTitle className="text-destructive">Error</CardTitle>
                <CardDescription>{error}</CardDescription>
              </CardHeader>
            </Card>
          ) : (
            <Card>
              <CardHeader>
                <CardTitle>Transactions</CardTitle>
                <CardDescription>
                  {transactions.length === 0
                    ? 'No transactions found'
                    : `Showing ${transactions.length} transaction${transactions.length > 1 ? 's' : ''}`}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <TransactionsTable
                  transactions={transactions}
                  hasMore={hasMore}
                  onLoadMore={handleLoadMore}
                  loading={loading}
                />
              </CardContent>
            </Card>
          )}
        </div>
      </main>
    </div>
  );
}

export const getServerSideProps: GetServerSideProps = async (context) => {
  // Check authentication
  const session = await getSSRSession(context);

  if (!session) {
    return {
      redirect: {
        destination: '/login',
        permanent: false,
      },
    };
  }

  try {
    // Get customer ID from Supabase
    const customerId = await getCustomerId(session.user.email);

    if (!customerId) {
      return {
        props: {
          initialTransactions: [],
          initialHasMore: false,
          customerId: '',
          error: 'No customer record found. You may need to complete a purchase first.',
        },
      };
    }

    // Fetch transactions from Paddle
    const { data, hasMore, error } = await getTransactions(customerId);

    if (error) {
      return {
        props: {
          initialTransactions: [],
          initialHasMore: false,
          customerId,
          error,
        },
      };
    }

    return {
      props: {
        initialTransactions: JSON.parse(JSON.stringify(data)),
        initialHasMore: hasMore,
        customerId,
      },
    };
  } catch (error) {
    console.error('Error fetching billing data:', error);
    return {
      props: {
        initialTransactions: [],
        initialHasMore: false,
        customerId: '',
        error: 'Failed to load billing history. Please try again later.',
      },
    };
  }
};
