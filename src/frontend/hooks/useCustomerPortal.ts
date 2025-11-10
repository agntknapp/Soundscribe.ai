'use client';

import { useState } from 'react';

/**
 * Hook for opening the Paddle Customer Portal
 * Allows customers to manage subscriptions and payment methods
 */
export function useCustomerPortal() {
  const [loading, setLoading] = useState(false);

  /**
   * Create a customer portal session and redirect to the portal
   * @param subscriptionIds - Optional array of subscription IDs to manage
   */
  const openPortal = async (subscriptionIds?: string[]) => {
    try {
      setLoading(true);

      const response = await fetch('/api/customer-portal/create-session', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          subscriptionIds: subscriptionIds || [],
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to create customer portal session');
      }

      const data = await response.json();
      
      // Redirect to the customer portal
      const portalUrl = data.urls?.general?.overview || data.urls?.subscriptions?.[0]?.updateSubscriptionPaymentMethod;
      
      if (portalUrl) {
        window.location.href = portalUrl;
      } else {
        throw new Error('No portal URL returned');
      }
    } catch (error) {
      console.error('Error opening customer portal:', error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  return { openPortal, loading };
}
