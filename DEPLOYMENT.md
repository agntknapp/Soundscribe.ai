# Deployment Guide

## Cloudflare Pages Deployment

This Next.js application is deployed to Cloudflare Pages using the OpenNext Cloudflare adapter.

### Architecture

- **Framework**: Next.js 16.0.1 with Pages Router
- **Adapter**: @opennextjs/cloudflare
- **Platform**: Cloudflare Pages + Workers
- **Storage**: Cloudflare R2 (incremental cache + media)
- **Deployment**: GitHub Actions (auto-deploy on push to `main`)

---

## Critical Rules for UI Libraries

### ⚠️ Client-Only Components

**All UI library components must use the `'use client'` directive.**

This includes:
- Radix UI components (`@radix-ui/*`)
- Any interactive components with event handlers
- Components using React hooks (useState, useEffect, etc.)

**Example:**
```tsx
'use client';

import * as React from 'react';
import * as DialogPrimitive from '@radix-ui/react-dialog';

export function Dialog() {
  // Component code
}
```

### Why?

Cloudflare Workers (used for server-side rendering) have limited module support. UI libraries like Radix UI contain browser-specific code that cannot run in the Workers runtime. The `'use client'` directive ensures these components are only bundled for client-side execution.

### Common Mistakes

❌ **DON'T** import UI libraries in server components or API routes:
```tsx
// pages/index.tsx (server component)
import { Button } from '@radix-ui/react-button'; // ❌ WRONG
```

✅ **DO** wrap UI components with `'use client'`:
```tsx
// src/frontend/components/ui/button.tsx
'use client';

import { Slot } from '@radix-ui/react-slot'; // ✅ CORRECT
```

---

## Clean Build & Deploy Hygiene

### Automated Clean Builds

The GitHub Actions workflow automatically clears caches before each deployment:

```yaml
- name: Clean build artifacts
  run: |
    rm -rf .next .open-next node_modules/.cache
```

This prevents stale module imports and ensures fresh builds.

### Manual Clean Build

If deploying locally, always clean first:

```bash
# Clean build artifacts
rm -rf .next .open-next node_modules/.cache

# Reinstall dependencies
pnpm install

# Build and deploy
pnpm run build
npx opennextjs-cloudflare build --openNextConfigPath open-next.config.mts
npx wrangler pages deploy .open-next --project-name=soundscribe-ai
```

### When to Force Clean Builds

Force a clean build when:
- ✅ Removing dependencies from `package.json`
- ✅ Changing OpenNext configuration (`open-next.config.mts`)
- ✅ Experiencing "module not found" errors in production
- ✅ Migrating between adapters or Next.js versions

---

## Wrangler Deployment Management

### List Deployments

```bash
npx wrangler pages deployments list --project-name=soundscribe-ai
```

### View Deployment Details

```bash
npx wrangler pages deployment tail <deployment-id>
```

### Purge Old Deployments

Cloudflare keeps deployment history. Old deployments can be promoted or deleted via the dashboard:

1. Go to: https://dash.cloudflare.com
2. Navigate to: **Pages** → **soundscribe-ai** → **Deployments**
3. Select old deployments and delete if needed

**Note:** You cannot delete the currently active production deployment.

---

## Troubleshooting

### "No such module" Errors

**Symptom:** Runtime error: `Error: No such module "@package-name"`

**Causes:**
1. Package is listed in `open-next.config.mts` `externalDependencies` (tells OpenNext NOT to bundle it)
2. UI library imported in server-side code without `'use client'`
3. Stale build artifacts from previous deployments

**Solutions:**
1. Remove package from `externalDependencies` in `open-next.config.mts`
2. Add `'use client'` directive to component files using the package
3. Force a clean build (see above)
4. Check Cloudflare deployment logs for the exact error location

### Stale Cache Issues

**Symptom:** Changes deployed but not visible in production

**Solutions:**
1. Purge Cloudflare cache:
   - Dashboard → **Caching** → **Purge Everything**
2. Verify deployment succeeded:
   ```bash
   npx wrangler pages deployment list --project-name=soundscribe-ai
   ```
3. Check deployment logs for errors:
   ```bash
   npx wrangler pages deployment tail
   ```

### Build Failures

**Symptom:** GitHub Actions deployment fails

**Solutions:**
1. Check workflow run logs: https://github.com/agntknapp/Soundscribe.ai/actions
2. Verify secrets are configured:
   - `CLOUDFLARE_API_TOKEN`
   - `CLOUDFLARE_ACCOUNT_ID`
3. Test build locally:
   ```bash
   pnpm run build
   npx opennextjs-cloudflare build
   ```

---

## CI/CD Workflow

### Auto-Deploy on Push

Pushes to `main` branch automatically trigger deployment via GitHub Actions.

**Workflow:** `.github/workflows/deploy-cloudflare.yml`

**Steps:**
1. Clean build artifacts
2. Install dependencies
3. Build Next.js
4. Build OpenNext artifacts
5. Deploy to Cloudflare Pages

### Manual Trigger

You can manually trigger deployment:

1. Go to: https://github.com/agntknapp/Soundscribe.ai/actions/workflows/deploy-cloudflare.yml
2. Click **Run workflow**
3. Select `main` branch
4. Click **Run workflow**

---

## Best Practices

### Before Removing Dependencies

1. Search codebase for imports:
   ```bash
   grep -r "from 'package-name'" src/
   ```
2. Remove all imports and component usage
3. Remove from `package.json`
4. Run `pnpm install` to update lockfile
5. Force clean build and deploy

### Adding New UI Libraries

1. Install package:
   ```bash
   pnpm add @ui-library/package
   ```
2. Create wrapper component with `'use client'`:
   ```tsx
   'use client';

   import { Component } from '@ui-library/package';

   export function MyComponent() {
     return <Component />;
   }
   ```
3. Export from `src/frontend/components/ui/index.ts`
4. Test build locally before deploying

### Monitoring Deployments

- **Logs**: https://dash.cloudflare.com → Pages → soundscribe-ai → Logs
- **Analytics**: https://dash.cloudflare.com → Pages → soundscribe-ai → Analytics
- **GitHub Actions**: https://github.com/agntknapp/Soundscribe.ai/actions

---

## Environment Variables

Production environment variables are stored in GitHub Secrets:
- `CLOUDFLARE_API_TOKEN` - Cloudflare API token for deployments
- `CLOUDFLARE_ACCOUNT_ID` - Cloudflare account ID

Application secrets are configured in Cloudflare Pages environment variables:
- Supabase credentials
- Paddle API keys
- Modal API keys

**Update via**: Cloudflare Dashboard → Pages → soundscribe-ai → Settings → Environment variables

---

## Support

For deployment issues:
1. Check deployment logs in Cloudflare Dashboard
2. Review GitHub Actions workflow run
3. Verify configuration files:
   - `open-next.config.mts`
   - `wrangler.jsonc`
   - `next.config.mjs`
