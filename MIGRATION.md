# Migration Manifest

This file records recent hygiene changes made to the repository.

## 1) prompt file — move to docs (kebab-case)
- old path: `prompt vs .txt`
- new path: `docs/prompts/prompt-vs.txt`
- rationale: Filenames with spaces are fragile in shells and CI. Kebab-case is cross-platform safe and URL-friendly.
- action taken: created `docs/prompts/prompt-vs.txt` and updated the original file to point to the new location.
- verification steps:
  1. Open `docs/prompts/prompt-vs.txt` and confirm content.
  2. Search repo for references to `prompt vs .txt` and update any scripts.

## 2) demo component — move into examples + re-export shim
- old implementation path: `src/frontend/components/home/header/localization-banner.tsx`
- new implementation path: `src/frontend/components/examples/localization-banner.example.tsx`
- shim left at old path: `src/frontend/components/home/header/localization-banner.tsx` now re-exports the component from the examples folder to preserve backward compatibility.
- rationale: Demo/example UI belongs in `examples/` to avoid mixing with production components.
- verification steps:
  1. Open `src/frontend/components/examples/localization-banner.example.tsx` and confirm content.
  2. Run TypeScript build or your project's build script to ensure no broken imports.

## 4) remove demo LocalizationBanner entirely (per request)
- old path(s):
  - `src/frontend/components/examples/localization-banner.example.tsx`
  - `src/frontend/components/home/header/localization-banner.tsx`
- new path: deleted (files replaced with deletion markers and empty exports)
- rationale: The demo-only component caused build/type errors and is not required for current app functionality. Removing it reduces noise and avoids accidental imports.
- action taken: replaced implementations with deletion markers and empty exports; removed usage from `src/frontend/components/home/home-page.tsx` (replaced with a comment).
- verification steps:
  1. Search the repository for `LocalizationBanner` references and confirm none remain (imports/usages removed).
  2. Run `npx tsc --noEmit` (requires a `tsconfig.json` and TypeScript installed) or your project's build: `npm run build`.
  3. If `npm run build` fails due to missing framework dependencies (e.g., Next.js), run `npm install` first and rerun the build.

## 3) billing stub — fail fast
- path: `src/billing/utils/subscriptionSync.ts`
- change: replaced a console.log no-op with `throw new Error('NotImplemented: syncSubscription - implement Supabase update')`.
- rationale: Avoid silent no-ops in billing-critical code; failing loudly surfaces missing implementations during dev/test.
- verification steps:
  1. Run unit/integration tests referencing subscription sync to ensure explicit failures are surfaced.
  2. When implementing, replace the throw with Supabase client logic and add tests.

---

If you want this manifest split into per-change files or added as a changelog entry in a PR, tell me and I will create a branch and commit with that PR-ready format.
