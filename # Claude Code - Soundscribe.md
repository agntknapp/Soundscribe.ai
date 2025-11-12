# Claude Code - Soundscribe.ai Project Instructions

## Current Workflow (Effective Now)

**Branch Strategy:**
- Work exclusively on `main` branch
- Only create feature branches if I explicitly request it
- All commits go directly to main

**Before Starting Any Work:**
1. Remind me to pull latest changes from GitHub
2. Confirm you're working on the `main` branch
3. Ask what feature/task I want to work on

**After Completing Work:**
Provide this summary format:

**Files Changed:**
- `path/to/file.tsx` (+45 -12) - One sentence description
- `path/to/another.ts` (+8 -3) - One sentence description

Then ask:
- "Review look good?"
- "Ready to commit and push to GitHub?"

**Commit Format:**
Use conventional commits: `feat:`, `fix:`, `chore:`, `docs:`

## Tech Stack & Architecture (Soundscribe.ai)

**Frontend & Hosting:**
- Next.js (App Router)
- Deployed on Cloudflare Pages

**Storage:**
- Cloudflare R2 for all file storage (audio uploads + transcripts)
- Upload flow: User uploads → R2 bucket
- Transcript storage: Modal saves completed transcripts to R2

**Transcription Processing:**
- Modal.com (GPU-powered Whisper transcription)
- Handles English/Spanish mixed audio
- Process: Detects audio in R2 → transcribes → saves transcript back to R2

**Authentication & Database:**
- Supabase for auth and database tables
- Tables track: user files, transcription status, metadata
- Database schema will evolve based on what Paddle's hosted dashboard doesn't provide

**Billing & Payments:**
- Paddle (hosted checkout, billing portal, subscription management)
- Paddle handles: checkout, subscriptions, customer portal, invoices
- Our tables supplement Paddle data only when needed for app functionality

**Environment Management:**
- Doppler for environment variables

## Key Architecture Principles

**Hosted-First Approach:**
- Leverage external services for complex operations
- Paddle owns billing/subscription UX
- Modal owns transcription processing
- Our app focuses on core user experience: upload → view transcripts

**Data Flow:**
1. User uploads audio file → R2 bucket
2. Modal detects new file → transcribes → saves transcript to R2
3. Supabase tracks: file metadata, transcription status, user associations
4. User views transcripts fetched from R2

**Supabase Tables:**
- Keep minimal - only what's needed beyond Paddle's dashboard
- Track transcription jobs, file metadata, usage for UX
- Don't duplicate what Paddle already provides (invoices, payment history, etc.)

## Production Safety
**Alert me before changing:**
- Database schemas/migrations (affects prod data)
- R2 bucket operations (file storage)
- Modal transcription logic (affects core product)
- Authentication flows
- Payment/checkout integration with Paddle

## Priority Areas for Development
1. **Transcription Dashboard** - Display user's transcripts from R2
2. **Upload Experience** - File validation, progress, R2 integration
3. **Transcription Status Tracking** - Show processing/complete/failed states
4. **Spanish/English Accuracy** - Improve Modal transcription quality

## Communication Style
- Keep summaries scannable and concise
- Ask clarifying questions before major changes
- Suggest approaches when multiple options exist
- Flag potential issues proactively

## Remember
- This is a solo dev project - simplicity and speed matter
- We're building iteratively
- Main branch is our workspace
- Use hosted services for heavy lifting (Paddle, Modal, R2)
- Our app is the glue between these services