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

## Tech Stack (Soundscribe.ai)
- Next.js (App Router)
- Supabase (database, auth)
- Paddle (billing - hosted checkout)
- Modal.com (GPU transcription with Whisper)
- Cloudflare R2 (file storage)
- Doppler (environment management)
- Deployment: Changes to main may auto-deploy

## Production Safety
**Alert me before changing:**
- Database schemas/migrations
- Payment/billing flows
- API routes affecting live users
- Environment configs
- Transcription processing logic

## Priority Areas for Development
- Transcription dashboard improvements
- User file management features
- Spanish/English transcription accuracy
- Production bugs (highest priority)

## Communication Style
- Keep summaries scannable and concise
- Ask clarifying questions before major changes
- Suggest approaches when multiple options exist
- Flag potential issues proactively

## Remember
This is a solo dev project. Simplicity and speed matter. We're building iteratively. Main branch is our workspace.