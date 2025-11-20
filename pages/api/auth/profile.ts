import type { NextApiRequest, NextApiResponse } from 'next';
import { createApiClient } from '@/lib/auth/pages-router';

/**
 * User Profile API - Create or update user profile
 * Called after successful signup to initialize user_profiles record
 */
export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method === 'POST') {
    return await createProfile(req, res);
  } else if (req.method === 'GET') {
    return await getProfile(req, res);
  } else if (req.method === 'PATCH') {
    return await updateProfile(req, res);
  }

  return res.status(405).json({ error: 'Method not allowed' });
}

/**
 * Create or initialize user profile after signup
 */
async function createProfile(req: NextApiRequest, res: NextApiResponse) {
  try {
    const supabase = createApiClient(req, res);
    const { data: { session } } = await supabase.auth.getSession();

    if (!session?.user) {
      return res.status(401).json({ error: 'Unauthorized' });
    }

    const { name, theme, default_language } = req.body;

    // Check if profile already exists
    const { data: existingProfile } = await supabase
      .from('user_profiles')
      .select('id')
      .eq('id', session.user.id)
      .single();

    if (existingProfile) {
      return res.status(200).json({
        message: 'Profile already exists',
        profile: existingProfile
      });
    }

    // Create new profile
    const { data: profile, error } = await supabase
      .from('user_profiles')
      .insert({
        id: session.user.id,
        email: session.user.email,
        name: name || session.user.user_metadata?.full_name || '',
        subscription_tier: 'free',
        subscription_status: 'active',
        minutes_used: 0,
        minutes_limit: 60, // Free tier default
        theme: theme || 'system',
        default_language: default_language || 'en',
      })
      .select()
      .single();

    if (error) throw error;

    return res.status(201).json({
      message: 'Profile created successfully',
      profile
    });
  } catch (error) {
    console.error('Error creating profile:', error);
    return res.status(500).json({
      error: 'Failed to create profile',
      details: error instanceof Error ? error.message : 'Unknown error'
    });
  }
}

/**
 * Get user profile
 */
async function getProfile(req: NextApiRequest, res: NextApiResponse) {
  try {
    const supabase = createApiClient(req, res);
    const { data: { session } } = await supabase.auth.getSession();

    if (!session?.user) {
      return res.status(401).json({ error: 'Unauthorized' });
    }

    const { data: profile, error } = await supabase
      .from('user_profiles')
      .select('*')
      .eq('id', session.user.id)
      .single();

    if (error) throw error;

    return res.status(200).json(profile);
  } catch (error) {
    console.error('Error fetching profile:', error);
    return res.status(500).json({
      error: 'Failed to fetch profile',
      details: error instanceof Error ? error.message : 'Unknown error'
    });
  }
}

/**
 * Update user profile
 */
async function updateProfile(req: NextApiRequest, res: NextApiResponse) {
  try {
    const supabase = createApiClient(req, res);
    const { data: { session } } = await supabase.auth.getSession();

    if (!session?.user) {
      return res.status(401).json({ error: 'Unauthorized' });
    }

    const { name, theme, default_language } = req.body;

    const { data: profile, error } = await supabase
      .from('user_profiles')
      .update({
        ...(name && { name }),
        ...(theme && { theme }),
        ...(default_language && { default_language }),
        updated_at: new Date().toISOString(),
      })
      .eq('id', session.user.id)
      .select()
      .single();

    if (error) throw error;

    return res.status(200).json({
      message: 'Profile updated successfully',
      profile
    });
  } catch (error) {
    console.error('Error updating profile:', error);
    return res.status(500).json({
      error: 'Failed to update profile',
      details: error instanceof Error ? error.message : 'Unknown error'
    });
  }
}
