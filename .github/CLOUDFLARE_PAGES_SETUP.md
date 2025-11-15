# Cloudflare Pages Deployment Setup

This document explains how to set up and use the GitHub Actions workflow for deploying the Soundscribe.ai Next.js application to Cloudflare Pages.

## Prerequisites

1. **Cloudflare Account** with Pages enabled
2. **Cloudflare API Token** with Pages and R2 permissions
3. **Doppler Account** for secret management (optional but recommended)
4. **GitHub Repository** with Actions enabled

## Required GitHub Secrets

Configure these secrets in your GitHub repository settings (`Settings` → `Secrets and variables` → `Actions`):

### Required Secrets

| Secret Name | Description | How to Get It |
|-------------|-------------|---------------|
| `CLOUDFLARE_API_TOKEN` | API token with Pages permissions | [Create API Token](https://dash.cloudflare.com/profile/api-tokens) with "Cloudflare Pages" template |
| `CLOUDFLARE_ACCOUNT_ID` | Your Cloudflare Account ID | Found in Cloudflare Dashboard URL or account settings |

### Optional Secrets

| Secret Name | Description | Required? |
|-------------|-------------|-----------|
| `DOPPLER_TOKEN` | Doppler service token for env vars | Optional (if using Doppler) |

## Creating Cloudflare API Token

1. Go to [Cloudflare Dashboard](https://dash.cloudflare.com/profile/api-tokens)
2. Click "Create Token"
3. Use the "Edit Cloudflare Pages" template, or create a custom token with:
   - **Account** → **Cloudflare Pages** → **Edit**
   - **Account** → **Workers R2 Storage** → **Edit** (for R2 buckets)
4. Set Account Resources to include your account
5. Create token and copy it immediately (you won't be able to see it again)
6. Add it to GitHub Secrets as `CLOUDFLARE_API_TOKEN`

## Finding Your Cloudflare Account ID

1. Log in to [Cloudflare Dashboard](https://dash.cloudflare.com)
2. Select any website/zone
3. Look at the URL: `https://dash.cloudflare.com/{ACCOUNT_ID}/...`
4. Or scroll to the bottom right of the dashboard to find "Account ID"
5. Add it to GitHub Secrets as `CLOUDFLARE_ACCOUNT_ID`

## R2 Bucket Setup

Before deploying, ensure you have the required R2 bucket in your Cloudflare account:

1. Go to **R2** section in Cloudflare Dashboard
2. Ensure the `soundscribe` bucket exists (used for all storage with folder prefixes):
   - `incremental-cache/` - Next.js build cache
   - `Media/` - User audio uploads
   - `Transcripts/` - Generated transcripts
3. Note the bucket name matches the binding in `wrangler.jsonc`

## Workflow Triggers

The workflow runs on:

- **Push to `main` branch**: Production deployment
- **Push to `staging` branch**: Staging deployment
- **Pull requests to `main`**: Preview deployment
- **Manual trigger**: Via GitHub Actions UI

## Workflow Steps

1. **Checkout**: Clones the repository
2. **Setup**: Installs Node.js 20 and pnpm
3. **Cache**: Caches pnpm dependencies for faster builds
4. **Doppler**: Injects environment variables (optional)
5. **Install**: Runs `pnpm install --frozen-lockfile`
6. **Build**: Runs `pnpm run build` for Next.js
7. **OpenNext**: Runs `pnpm exec open-next build --platform cloudflare`
8. **Prepare**: Renames `worker.js` to `_worker.js`
9. **Config**: Creates Pages-compatible `wrangler.toml` (WITHOUT `account_id`)
10. **Validate**: Checks for reserved bindings and invalid config
11. **Deploy**: Deploys to Cloudflare Pages using `wrangler pages deploy`
12. **Summary**: Outputs deployment URL and status

## Key Configuration Details

### wrangler.jsonc Structure

The project uses a Pages-compatible `wrangler.jsonc`:

```jsonc
{
  "name": "soundscribe-ai",
  "compatibility_date": "2025-11-15",
  "compatibility_flags": ["nodejs_compat"],
  "pages_build_output_dir": ".open-next",
  "r2_buckets": [
    {
      "binding": "NEXT_INC_CACHE_R2_BUCKET",
      "bucket_name": "soundscribe",
      "preview_bucket_name": "soundscribe",
      "jurisdiction": "eu"
    }
  ]
}
```

**Note:** This uses a single `soundscribe` bucket with folder prefixes:
- `incremental-cache/` - Managed automatically by OpenNext
- `Media/` - For user audio uploads (when implemented)
- `Transcripts/` - For generated transcripts (when implemented)

**Important:**
- ❌ **No `account_id`**: Pages projects don't support this field
- ❌ **No `ASSETS` binding**: This is reserved by Cloudflare
- ✅ **Use `CLOUDFLARE_ACCOUNT_ID` env var**: Set via GitHub Secret instead

### OpenNext Configuration

The workflow uses:
- **OpenNext version**: `@opennextjs/cloudflare@1.12.0` (or latest)
- **Next.js version**: 16.0.1+
- **Platform**: Cloudflare adapter
- **Output**: `.open-next/` directory

## Troubleshooting

### Deployment Fails with "account_id not supported"

**Solution**: The workflow already handles this by creating `wrangler.toml` without `account_id`. Ensure you have `CLOUDFLARE_ACCOUNT_ID` set as a GitHub Secret.

### Reserved "ASSETS" binding error

**Solution**: The workflow validates and rejects any `wrangler.toml` with `ASSETS` binding. This is handled automatically.

### OpenNext build fails

**Possible causes:**
1. Missing dependencies: Run `pnpm install` locally
2. Incompatible Next.js version: Check `package.json`
3. Invalid Next.js config: Review `next.config.js`

**Debug locally:**
```bash
pnpm run build
pnpm exec open-next build --platform cloudflare
ls -la .open-next/
```

### Worker file not found

**Solution**: The workflow renames `worker.js` to `_worker.js` automatically. If both are missing, the OpenNext build may have failed.

### Git dirty state issues

**Solution**: The workflow automatically stashes uncommitted changes before deployment and restores them afterward.

### R2 bucket binding errors

**Solution**:
1. Verify the `soundscribe` bucket exists in Cloudflare Dashboard
2. Check bucket name matches in `wrangler.jsonc`
3. Ensure API token has R2 permissions
4. Verify the bucket uses folder prefixes: `incremental-cache/`, `Media/`, `Transcripts/`

## Manual Deployment

To deploy manually from your local machine:

```bash
# Install dependencies
pnpm install

# Build Next.js
pnpm run build

# Run OpenNext build
pnpm exec open-next build --platform cloudflare

# Rename worker file
mv .open-next/worker.js .open-next/_worker.js

# Verify wrangler.jsonc (already configured)
cat wrangler.jsonc
# Should show single NEXT_INC_CACHE_R2_BUCKET binding to "soundscribe" bucket

# Deploy (ensure you're logged in with wrangler)
export CLOUDFLARE_ACCOUNT_ID="your-account-id"
npx wrangler pages deploy .open-next --project-name=soundscribe-ai
```

## Monitoring Deployments

1. **GitHub Actions**: View workflow runs in the "Actions" tab
2. **Cloudflare Dashboard**: Monitor deployments in Pages section
3. **Deployment Summary**: Check the GitHub Actions run summary for URLs

## Performance

Typical deployment times:
- **Install dependencies**: 30-60s (cached: 10-20s)
- **Build Next.js**: 60-120s
- **OpenNext build**: 20-40s
- **Deploy to Pages**: 30-60s
- **Total**: ~3-5 minutes (first run), ~2-3 minutes (cached)

## Security Best Practices

1. ✅ Never commit API tokens to git
2. ✅ Use GitHub Secrets for all sensitive data
3. ✅ Rotate API tokens regularly
4. ✅ Use scoped API tokens (not Global API Key)
5. ✅ Enable branch protection for `main`
6. ✅ Require PR reviews before merging

## Support

- **Cloudflare Pages Docs**: https://developers.cloudflare.com/pages/
- **OpenNext Docs**: https://opennext.js.org/cloudflare
- **Wrangler CLI Docs**: https://developers.cloudflare.com/workers/wrangler/
- **GitHub Actions Docs**: https://docs.github.com/actions

## Version History

| Date | Change |
|------|--------|
| 2025-11-15 | Initial workflow creation with Pages-compatible config |
