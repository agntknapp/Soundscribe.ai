# Educational Glossary — Soundscribe.ai

## Repo Hygiene
- **Definition:** Cleaning and organizing a code repository to remove fragile files, clarify stubs, and enforce consistent structure.
- **Why It Matters:** Prevents sprawl, makes onboarding easier, and ensures builds succeed.

## Migration Manifest
- **Definition:** A log of changes made during repo hygiene or migrations.
- **Format:** Each entry includes the change, rationale, and verification steps.
- **Purpose:** Provides transparency and onboarding clarity for contributors.

## tsconfig.json
- **Definition:** TypeScript’s configuration file that defines compiler options.
- **Key Fields:**
  - `jsx`: How JSX is handled (`react-jsx` for React 17+).
  - `strict`: Enables strict type checking.
  - `esModuleInterop`: Smooths imports from CommonJS.
  - `skipLibCheck`: Skips type checking in `node_modules`.
- **Why It Matters:** Ensures TypeScript understands your project’s structure.

## Path Aliases vs. Relative Imports
- **Path Aliases (`@/...`):** Shortcuts that require config in `tsconfig.json` and bundler.
- **Relative Imports (`../../`):** Explicit paths that work out of the box.
- **Decision:** Use relative imports for simplicity in a solo beginner project.

## Supabase
- **Definition:** An open-source backend-as-a-service built on Postgres.
- **Features:** Auth, database, storage, and real-time APIs.
- **Best Practices:** Use RLS (Row-Level Security) and store external IDs (like Paddle subscription IDs) for correlation.

## Paddle Billing API
- **Definition:** Paddle’s modern unified API for subscriptions, transactions, and checkout.
- **Standards:**
  - REST + JSON.
  - Authentication via Bearer tokens.
  - Versioning via `Paddle-Version` header.
- **Best Practices:** Use webhooks for subscription lifecycle events, verify signatures, and process idempotently.

## Webhooks
- **Definition:** HTTP callbacks sent by Paddle to notify your app of events.
- **Best Practices:** Subscribe to key events, verify signatures, store Paddle IDs, and handle duplicates gracefully.

## Environment Variables
- **Definition:** Config values stored outside code (e.g., API keys).
- **Usage:** Separate sandbox vs. live credentials (`PADDLE_API_KEY`, `SUPABASE_URL`, etc.).
- **Why It Matters:** Keeps secrets secure and makes deployments portable.

## Cloudflare Pages
- **Definition:** A JAMstack hosting platform for frontend frameworks like Next.js.
- **Usage:** Connect repo, set build command/output directory, configure environment variables.
- **Best Practices:** Verify build logs, use Pages Functions for server logic if needed.
