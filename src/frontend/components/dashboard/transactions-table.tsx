'use client';

import { Transaction } from '@paddle/paddle-node-sdk';
import dayjs from 'dayjs';
import { Badge } from '@/frontend/components/ui/badge';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/frontend/components/ui/table';
import { Button } from '@/frontend/components/ui/button';

interface TransactionsTableProps {
  transactions: Transaction[];
  hasMore: boolean;
  onLoadMore?: () => void;
  loading?: boolean;
}

const getStatusVariant = (
  status: string
): 'success' | 'warning' | 'destructive' | 'secondary' => {
  switch (status) {
    case 'completed':
    case 'paid':
      return 'success';
    case 'past_due':
      return 'warning';
    case 'canceled':
      return 'destructive';
    default:
      return 'secondary';
  }
};

const formatCurrency = (amount: string, currencyCode: string): string => {
  const numericAmount = parseInt(amount, 10) / 100;
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: currencyCode,
  }).format(numericAmount);
};

export function TransactionsTable({
  transactions,
  hasMore,
  onLoadMore,
  loading = false,
}: TransactionsTableProps) {
  if (transactions.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground">No transactions found</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Date</TableHead>
              <TableHead>Description</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Amount</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {transactions.map((transaction) => {
              const firstItem = transaction.items?.[0];
              const description =
                firstItem?.price?.description ||
                firstItem?.price?.name ||
                'Transaction';

              return (
                <TableRow key={transaction.id}>
                  <TableCell className="font-medium">
                    {dayjs(transaction.createdAt).format('MMM DD, YYYY')}
                  </TableCell>
                  <TableCell>{description}</TableCell>
                  <TableCell>
                    <Badge variant={getStatusVariant(transaction.status)}>
                      {transaction.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right font-medium">
                    {transaction.details?.totals?.total &&
                    transaction.details?.totals?.currencyCode
                      ? formatCurrency(
                          transaction.details.totals.total,
                          transaction.details.totals.currencyCode
                        )
                      : '-'}
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </div>

      {hasMore && onLoadMore && (
        <div className="flex justify-center">
          <Button
            variant="outline"
            onClick={onLoadMore}
            disabled={loading}
          >
            {loading ? 'Loading...' : 'Load more'}
          </Button>
        </div>
      )}
    </div>
  );
}
