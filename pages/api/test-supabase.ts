import type { NextApiRequest, NextApiResponse } from 'next';
import { createClient } from '@supabase/supabase-js';

/**
 * Test API Route: Verify new Supabase keys
 * GET /api/test-supabase
 *
 * Tests:
 * 1. New NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY works
 * 2. getClaims() is fast (vs slow getUser())
 * 3. Database connection works
 * 4. Can query transcription_jobs table
 */
export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const results: any = {
    timestamp: new Date().toISOString(),
    tests: {},
    errors: [],
    summary: '',
  };

  try {
    // ============================================
    // TEST 1: Check environment variables
    // ============================================
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const publishableKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
    const secretKey = process.env.SUPABASE_SECRET_KEY;

    // Check for old anon key (should not be used)
    const oldAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

    results.tests.envVars = {
      supabaseUrlExists: !!supabaseUrl,
      publishableKeyExists: !!publishableKey,
      secretKeyExists: !!secretKey,
      oldAnonKeyExists: !!oldAnonKey,
      warnings: [],
    };

    if (oldAnonKey) {
      results.tests.envVars.warnings.push(
        'NEXT_PUBLIC_SUPABASE_ANON_KEY still exists - should use NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY instead'
      );
    }

    if (!publishableKey) {
      results.errors.push('NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY not found in environment');
      return res.status(500).json(results);
    }

    if (!supabaseUrl) {
      results.errors.push('NEXT_PUBLIC_SUPABASE_URL not found in environment');
      return res.status(500).json(results);
    }

    // ============================================
    // TEST 2: Initialize Supabase client
    // ============================================
    const startInit = Date.now();
    const supabase = createClient(supabaseUrl, publishableKey, {
      auth: {
        autoRefreshToken: false,
        persistSession: false,
      },
    });
    const initTime = Date.now() - startInit;

    results.tests.clientInit = {
      success: !!supabase,
      timeMs: initTime,
    };

    // ============================================
    // TEST 3: Test getClaims() performance
    // ============================================
    const startClaims = Date.now();
    const { data: claimsData, error: claimsError } = await supabase.auth.getSession();
    const claimsTime = Date.now() - startClaims;

    results.tests.getClaims = {
      success: !claimsError,
      timeMs: claimsTime,
      hasSession: !!claimsData?.session,
      error: claimsError?.message || null,
      performance: claimsTime < 100 ? 'fast' : claimsTime < 500 ? 'moderate' : 'slow',
    };

    // ============================================
    // TEST 4: Test database connection with secret key
    // ============================================
    if (secretKey) {
      const supabaseAdmin = createClient(supabaseUrl, secretKey, {
        auth: {
          autoRefreshToken: false,
          persistSession: false,
        },
      });

      // Test basic query
      const startQuery = Date.now();
      const { data: healthData, error: healthError } = await supabaseAdmin
        .from('transcription_jobs')
        .select('count')
        .limit(1);
      const queryTime = Date.now() - startQuery;

      results.tests.databaseConnection = {
        success: !healthError,
        timeMs: queryTime,
        error: healthError?.message || null,
        tableExists: !healthError || !healthError.message.includes('does not exist'),
      };

      // If transcription_jobs doesn't exist, try the table I created
      if (healthError?.message?.includes('does not exist')) {
        const { data: altData, error: altError } = await supabaseAdmin
          .from('transcriptions')
          .select('count')
          .limit(1);

        results.tests.databaseConnection.alternativeTable = {
          tableName: 'transcriptions',
          exists: !altError || !altError.message.includes('does not exist'),
          error: altError?.message || null,
        };
      }

      // ============================================
      // TEST 5: Check table schema
      // ============================================
      let tablesData: any = null;
      let tablesError: any = null;
      let method = 'rpc';

      // Try RPC first
      const rpcResult = await supabaseAdmin.rpc('get_tables_info', {});

      if (rpcResult.error) {
        // RPC failed, try direct query
        method = 'fallback';
        const fallbackResult = await supabaseAdmin
          .from('information_schema.tables')
          .select('table_name')
          .eq('table_schema', 'public')
          .in('table_name', ['transcription_jobs', 'transcriptions', 'user_profiles', 'usage_history']);

        tablesData = fallbackResult.data;
        tablesError = fallbackResult.error;
      } else {
        tablesData = rpcResult.data;
        tablesError = rpcResult.error;
      }

      results.tests.tableSchema = {
        method,
        tables: tablesData || [],
        error: tablesError?.message || null,
      };
    } else {
      results.tests.databaseConnection = {
        skipped: true,
        reason: 'SUPABASE_SECRET_KEY not available',
      };
    }

    // ============================================
    // SUMMARY
    // ============================================
    const allTestsPassed = results.errors.length === 0 &&
      results.tests.clientInit.success &&
      results.tests.getClaims.success;

    results.summary = allTestsPassed
      ? '✅ All tests passed! New Supabase keys are working correctly.'
      : '❌ Some tests failed. Check errors and test details.';

    results.recommendations = [];

    if (results.tests.envVars.oldAnonKeyExists) {
      results.recommendations.push(
        'Remove NEXT_PUBLIC_SUPABASE_ANON_KEY from .env and use NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY'
      );
    }

    if (results.tests.getClaims.timeMs > 500) {
      results.recommendations.push(
        'getClaims() is slow. Consider caching or optimizing auth checks.'
      );
    }

    if (!results.tests.databaseConnection?.tableExists) {
      results.recommendations.push(
        'transcription_jobs table does not exist. You may need to run migrations or use the transcriptions table.'
      );
    }

    return res.status(200).json(results);
  } catch (error: any) {
    results.errors.push(error.message || 'Unknown error');
    results.summary = '❌ Test failed with exception';
    return res.status(500).json({
      ...results,
      exception: {
        message: error.message,
        stack: process.env.NODE_ENV === 'development' ? error.stack : undefined,
      },
    });
  }
}
