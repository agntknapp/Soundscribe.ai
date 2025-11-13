/// REMOVED_EDGE: export const runtime = 'server';

import type { NextApiRequest, NextApiResponse } from 'next';
import { createApiClient } from '@/auth/pages-router';

/**
 * OAuth callback handler for Supabase authentication
 * Handles Google OAuth and email confirmation redirects
 */
export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const code = req.query.code as string;

  if (code) {
    const supabase = createApiClient(req, res);
    await supabase.auth.exchangeCodeForSession(code);
  }

  // Redirect to dashboard after successful authentication
  res.redirect(307, '/dashboard');
}
