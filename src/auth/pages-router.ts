/**
 * Pages Router compatible Supabase utilities
 * Use these for API routes and getServerSideProps
 * No middleware, no edge functions - simple and transparent
 */

import { createServerClient, type CookieOptions } from '@supabase/ssr';
import type { NextApiRequest, NextApiResponse } from 'next';
import type { GetServerSidePropsContext } from 'next';

/**
 * Create Supabase client for API routes
 * Usage: const supabase = createApiClient(req, res);
 */
export function createApiClient(req: NextApiRequest, res: NextApiResponse) {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !key) {
    throw new Error('Missing Supabase environment variables');
  }

  return createServerClient(url, key, {
    cookies: {
      getAll() {
        return Object.keys(req.cookies).map((name) => ({
          name,
          value: req.cookies[name] || '',
        }));
      },
      setAll(cookiesToSet) {
        cookiesToSet.forEach(({ name, value, options }) => {
          res.setHeader('Set-Cookie', serializeCookie(name, value, options));
        });
      },
    },
  });
}

/**
 * Create Supabase client for getServerSideProps
 * Usage: const supabase = createSSRClient(context);
 */
export function createSSRClient(context: GetServerSidePropsContext) {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !key) {
    throw new Error('Missing Supabase environment variables');
  }

  return createServerClient(url, key, {
    cookies: {
      getAll() {
        return Object.keys(context.req.cookies).map((name) => ({
          name,
          value: context.req.cookies[name] || '',
        }));
      },
      setAll(cookiesToSet) {
        cookiesToSet.forEach(({ name, value, options }) => {
          context.res.setHeader('Set-Cookie', serializeCookie(name, value, options));
        });
      },
    },
  });
}

/**
 * Helper to serialize cookies
 */
function serializeCookie(name: string, value: string, options: CookieOptions = {}) {
  const parts = [`${name}=${encodeURIComponent(value)}`];

  if (options.maxAge) {
    parts.push(`Max-Age=${options.maxAge}`);
  }

  if (options.domain) {
    parts.push(`Domain=${options.domain}`);
  }

  if (options.path) {
    parts.push(`Path=${options.path}`);
  }

  if (options.expires) {
    parts.push(`Expires=${options.expires.toUTCString()}`);
  }

  if (options.httpOnly) {
    parts.push('HttpOnly');
  }

  if (options.secure) {
    parts.push('Secure');
  }

  if (options.sameSite) {
    parts.push(`SameSite=${options.sameSite}`);
  }

  return parts.join('; ');
}

/**
 * Get current user session from API route
 * Returns null if not authenticated
 *
 * SECURITY: Uses getUser() for proper asymmetric JWT validation (RS256)
 * getUser() validates the JWT signature with Supabase's servers
 * getSession() alone only reads cookies without verification
 */
export async function getSession(req: NextApiRequest, res: NextApiResponse) {
  const supabase = createApiClient(req, res);

  // Validate JWT signature with Supabase (asymmetric verification)
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error || !user) {
    return null;
  }

  // Return session after user verification
  const {
    data: { session },
  } = await supabase.auth.getSession();

  return session;
}

/**
 * Require authentication in API routes
 * Throws error if not authenticated
 */
export async function requireAuth(req: NextApiRequest, res: NextApiResponse) {
  const session = await getSession(req, res);
  if (!session) {
    throw new Error('Unauthorized');
  }
  return session;
}

/**
 * Get current user session from getServerSideProps
 * Returns null if not authenticated
 *
 * SECURITY: Uses getUser() for proper asymmetric JWT validation (RS256)
 * getUser() validates the JWT signature with Supabase's servers
 * getSession() alone only reads cookies without verification
 */
export async function getSSRSession(context: GetServerSidePropsContext) {
  const supabase = createSSRClient(context);

  // Validate JWT signature with Supabase (asymmetric verification)
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error || !user) {
    return null;
  }

  // Return session after user verification
  const {
    data: { session },
  } = await supabase.auth.getSession();

  return session;
}
