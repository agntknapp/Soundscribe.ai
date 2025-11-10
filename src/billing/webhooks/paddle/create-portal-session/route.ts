'use server';

import { NextRequest, NextResponse } from 'next/server';
import { getPaddleInstance } from '@/billing/utils/get-paddle-instance';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { customerId, subscriptionIds } = body;

    if (!customerId) {
      return NextResponse.json(
        { error: 'Customer ID is required' },
        { status: 400 }
      );
    }

    const paddle = getPaddleInstance();

    // Create customer portal session using Paddle Node SDK
    // The SDK method signature is: create(customerId, subscriptionIds?)
    const portalSession = await paddle.customerPortalSessions.create(
      customerId,
      subscriptionIds && subscriptionIds.length > 0 ? subscriptionIds : []
    );

    return NextResponse.json(portalSession);
  } catch (error) {
    console.error('Error creating customer portal session:', error);
    return NextResponse.json(
      { error: 'Failed to create portal session', details: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    );
  }
}
