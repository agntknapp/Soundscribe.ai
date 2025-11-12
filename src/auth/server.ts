/**
 * Server-side Supabase client wrapper
 * Re-exports from pages-router for convenience
 */

import type { NextApiRequest, NextApiResponse } from 'next';
import { createApiClient } from './pages-router';

/**
 * Create Supabase client for API routes
 * Alias for createApiClient from pages-router
 */
export function createClient(context: { req: NextApiRequest; res: NextApiResponse }) {
  return createApiClient(context.req, context.res);
}
