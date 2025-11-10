"use server";

import { NextResponse } from 'next/server';
import { getPaddleInstance } from '@/billing/utils/get-paddle-instance';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { items, customer } = body;

    if (!items || !Array.isArray(items) || items.length === 0) {
      return NextResponse.json({ error: 'Items array is required' }, { status: 400 });
    }

    const paddle = getPaddleInstance();

    const convertedItems = items.map((item: { priceId?: string; price_id?: string; quantity?: number }) => ({
      price_id: item.priceId || item.price_id,
      quantity: item.quantity ?? 1,
    }));

    const returnUrl = (process.env.PADDLE_RETURN_URL || 'https://soundscribe.ai').replace(/\/$/, '') + '/checkout/success';

    // create transaction using Paddle server SDK
    // Use a typed wrapper instead of `any` to satisfy linting and preserve type safety.
    const createFn = (paddle.transactions.create as unknown) as (
      payload: {
        items: Array<{ price_id?: string; quantity: number }>;
        collection_mode: 'automatic' | 'manual';
        checkout_data?: { return_url?: string };
        customer?: unknown;
      }
    ) => Promise<{ id?: string; checkout?: { url?: string }; status?: string }>;

    const transaction = await createFn({
      items: convertedItems,
      collection_mode: 'automatic',
      checkout_data: { return_url: returnUrl },
      ...(customer && { customer }),
    });

    return NextResponse.json({ id: transaction.id, checkout: { url: transaction.checkout?.url }, status: transaction.status });
  } catch (err) {
    return NextResponse.json({ error: 'Failed to create transaction', details: err instanceof Error ? err.message : 'unknown' }, { status: 500 });
  }
}
