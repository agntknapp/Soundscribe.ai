'use server';

import { NextRequest, NextResponse } from 'next/server';
import { getPaddleInstance } from '@/billing/utils/get-paddle-instance';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { items, customerId, customer } = body;

    if (!items || !Array.isArray(items) || items.length === 0) {
      return NextResponse.json({ error: 'Items array is required' }, { status: 400 });
    }

    if (!process.env.PADDLE_API_KEY) {
      return NextResponse.json({ error: 'PADDLE_API_KEY is not configured' }, { status: 500 });
    }

    const paddle = getPaddleInstance();

    const convertedItems = items.map((item: { priceId?: string; price_id?: string; quantity?: number }) => ({
      price_id: item.priceId || item.price_id,
      quantity: item.quantity ?? 1,
    }));

    const returnUrl = (process.env.PADDLE_RETURN_URL || 'https://soundscribe.ai').replace(/\/$/, '') + '/checkout/success';
    // Log the resolved return URL for debugging Paddle redirects
    console.log('[Paddle] Resolved returnUrl for checkout:', returnUrl);
    if (!returnUrl.startsWith('https://')) {
      console.warn('[Paddle] Warning: returnUrl does not start with https:// — Paddle may reject or mis-handle redirects:', returnUrl);
    }

    // Call the Paddle SDK create function. Cast via unknown to avoid explicit `any` lint errors.
    const createFn = (paddle.transactions.create as unknown) as (payload: unknown) => Promise<unknown>;
    const transaction = (await createFn({
      items: convertedItems,
      ...(customerId && { customer_id: customerId }),
      ...(customer && { customer }),
      collection_mode: 'automatic',
      checkout_data: { return_url: returnUrl },
    })) as { id?: string; checkout?: { url?: string }; status?: string };

    return NextResponse.json({ id: transaction.id, checkout: { url: transaction.checkout?.url }, status: transaction.status });
  } catch (err) {
    return NextResponse.json({ error: 'Failed to create transaction', details: err instanceof Error ? err.message : 'Unknown error' }, { status: 500 });
  }
}
