# Supabase New Key Testing Guide

## What Changed

Updated codebase to support new Supabase key naming:
- `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` (new, recommended)
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` (legacy, fallback)

## Files Modified

1. **`.env.example`** - Added publishable key documentation
2. **`src/auth/client.ts`** - Updated to prefer publishable key
3. **`src/auth/pages-router.ts`** - Updated both API and SSR clients
4. **`src/auth/server.ts`** - Created wrapper for API routes
5. **`pages/api/test-supabase.ts`** - New test endpoint (see below)

## Environment Variables

Update your `.env.local` to include:

```env
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=your-project-url.supabase.co

# NEW: Use publishable key (faster)
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=your-publishable-key

# LEGACY: Old anon key (can be removed if using publishable key)
# NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key

# Server-side service role key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
```

## Testing Steps

### 1. Get Keys from Doppler/Supabase

From Supabase Dashboard → Settings → API:
- Copy the new "Publishable" key (anon role)
- Copy the Service Role key

Or use Doppler to sync keys.

### 2. Update Local Environment

```bash
# Add to .env.local
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=eyJhbG...
SUPABASE_SERVICE_ROLE_KEY=eyJhbG...
```

### 3. Run Test Endpoint

```bash
# Start dev server
pnpm dev

# In another terminal, test the endpoint
curl http://localhost:3000/api/test-supabase | jq
```

**Expected Response:**

```json
{
  "timestamp": "2025-11-12T...",
  "tests": {
    "envVars": {
      "supabaseUrlExists": true,
      "publishableKeyExists": true,
      "serviceRoleKeyExists": true,
      "oldAnonKeyExists": false,
      "warnings": []
    },
    "clientInit": {
      "success": true,
      "timeMs": 5
    },
    "getClaims": {
      "success": true,
      "timeMs": 12,
      "hasSession": false,
      "error": null,
      "performance": "fast"
    },
    "databaseConnection": {
      "success": true,
      "timeMs": 45,
      "error": null,
      "tableExists": true
    },
    "tableSchema": {
      "method": "rpc",
      "tables": [...],
      "error": null
    }
  },
  "summary": "✅ All tests passed! New Supabase keys are working correctly.",
  "recommendations": []
}
```

### 4. What the Test Checks

✅ **Environment Variables**
- Publishable key exists
- Service role key exists
- Warns if old anon key still present

✅ **Client Initialization**
- Supabase client creates successfully
- Measures initialization time

✅ **getClaims() Performance**
- Tests auth method performance
- Should be <100ms (fast)
- Reports if slow (>500ms)

✅ **Database Connection**
- Tests service role access
- Queries transcription_jobs table
- Falls back to transcriptions table
- Reports if tables don't exist

✅ **Table Schema**
- Attempts to list available tables
- Checks for transcription-related tables

## Troubleshooting

### Issue: "NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY not found"

**Solution:**
- Add key to `.env.local`
- Restart dev server (`pnpm dev`)
- Verify key is correct in Doppler/Supabase

### Issue: "getClaims is slow (>500ms)"

**Solution:**
- This is expected if using old anon key
- Switch to publishable key for better performance
- Check network latency to Supabase

### Issue: "transcription_jobs table does not exist"

**Solution:**
- Check which tables exist in your Supabase database
- Run appropriate migrations
- Update code to use existing table name

### Issue: "Database connection failed"

**Solution:**
- Verify `SUPABASE_SERVICE_ROLE_KEY` is correct
- Check Supabase project is active
- Verify RLS policies aren't blocking service role

## Next Steps

Once test passes:

1. **Remove old anon key** from `.env.local` (if using publishable key)
2. **Update Doppler** with new key names
3. **Test authenticated flows**:
   - Sign up / Sign in
   - Upload page
   - Status page
   - Download transcript
4. **Monitor performance** - getClaims should be consistently fast

## Differences: Publishable Key vs Anon Key

| Feature | Anon Key | Publishable Key |
|---------|----------|-----------------|
| **Speed** | Slower | Faster |
| **Purpose** | Legacy auth | Modern auth |
| **Performance** | ~200-500ms | <100ms |
| **Compatibility** | All Supabase versions | Newer versions |
| **Recommended** | ❌ Deprecated | ✅ Use this |

## Clean Up

After confirming publishable key works:

```bash
# Remove from .env.local
# NEXT_PUBLIC_SUPABASE_ANON_KEY=...  # DELETE THIS LINE

# Update Doppler to only use publishable key
# Remove NEXT_PUBLIC_SUPABASE_ANON_KEY from Doppler
```

## Questions?

- Test endpoint: `GET /api/test-supabase`
- Check logs: `pnpm dev` console output
- Verify keys: Supabase Dashboard → Settings → API
