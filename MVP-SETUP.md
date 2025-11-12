# Soundscribe MVP Setup Guide

This guide will walk you through setting up the Soundscribe MVP from scratch.

## 🎯 MVP Features

The MVP includes:
- ✅ Social OAuth (Google) + Email/Password authentication
- ✅ Free tier: 3 transcriptions per month (always free)
- ✅ Upload page with drag-and-drop
- ✅ Audio transcription via OpenAI Whisper
- ✅ Status page with real-time polling
- ✅ Download completed transcripts
- ✅ Cloudflare R2 storage for audio files and transcripts
- ✅ Modal serverless backend for processing
- ✅ Paddle integration for future paid plans

## 📋 Prerequisites

Before starting, you'll need accounts and API keys from:
1. [Supabase](https://supabase.com) - Auth & Database
2. [Cloudflare R2](https://cloudflare.com/products/r2/) - Object storage
3. [Modal](https://modal.com) - Serverless backend
4. [OpenAI](https://platform.openai.com) - Whisper transcription API
5. [Paddle](https://paddle.com) - Payment processing (optional for MVP testing)

## 🗄️ Step 1: Database Setup

### 1.1 Create Supabase Project

1. Go to [Supabase Dashboard](https://supabase.com/dashboard)
2. Create a new project
3. Save your project URL and API keys

### 1.2 Run Database Migrations

In your Supabase SQL Editor, run these migrations in order:

**Migration 1: Paddle Tables** (if not already run)
```bash
# In Supabase SQL Editor
# Copy and paste contents from: supabase/migrations/001_create_paddle_tables.sql
```

**Migration 2: Transcriptions Table** (NEW - required for MVP)
```bash
# In Supabase SQL Editor
# Copy and paste contents from: supabase/migrations/002_create_transcriptions_table.sql
```

### 1.3 Configure Google OAuth (Optional but Recommended)

1. Go to [Google Cloud Console](https://console.cloud.google.com)
2. Create a new project or select existing
3. Enable Google+ API
4. Create OAuth 2.0 credentials:
   - Application type: Web application
   - Authorized redirect URIs: `https://your-project.supabase.co/auth/v1/callback`
5. Copy Client ID and Client Secret
6. In Supabase Dashboard:
   - Go to Authentication → Providers
   - Enable Google provider
   - Paste Client ID and Client Secret
   - Save

### 1.4 Get Supabase Credentials

Copy these from Supabase Dashboard → Settings → API:
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY` (Settings → API → service_role key)

## ☁️ Step 2: Cloudflare R2 Setup

### 2.1 Create R2 Bucket

1. Go to [Cloudflare Dashboard](https://dash.cloudflare.com)
2. Navigate to R2
3. Create a new bucket named `soundscribe-media` (or your preferred name)

### 2.2 Create API Token

1. In R2, go to "Manage R2 API Tokens"
2. Create a new API token with:
   - Permissions: Object Read & Write
   - Bucket: Select your bucket or "Apply to all buckets"
3. Save these credentials:
   - `R2_ACCOUNT_ID` (from R2 dashboard URL)
   - `R2_ACCESS_KEY_ID`
   - `R2_SECRET_ACCESS_KEY`
   - `R2_BUCKET_NAME`

## 🤖 Step 3: OpenAI Setup

1. Go to [OpenAI Platform](https://platform.openai.com/api-keys)
2. Create a new API key
3. Save as `OPENAI_API_KEY`

**Note:** OpenAI Whisper API costs $0.006 per minute of audio. For 3 free transcriptions per user per month, budget accordingly.

## 🚀 Step 4: Modal Backend Setup

### 4.1 Install Modal CLI

```bash
pip install modal
```

### 4.2 Authenticate Modal

```bash
modal token new
```

This will open a browser to authenticate with Modal.

### 4.3 Create Modal Secrets

Create three secrets in Modal:

**Supabase Secret:**
```bash
modal secret create soundscribe-supabase \
  SUPABASE_URL=your-supabase-url \
  SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
```

**R2 Secret:**
```bash
modal secret create soundscribe-r2 \
  R2_ACCOUNT_ID=your-account-id \
  R2_ACCESS_KEY_ID=your-access-key \
  R2_SECRET_ACCESS_KEY=your-secret-key \
  R2_BUCKET_NAME=soundscribe-media
```

**OpenAI Secret:**
```bash
modal secret create soundscribe-openai \
  OPENAI_API_KEY=your-openai-api-key
```

**Paddle Secret (optional for MVP):**
```bash
modal secret create soundscribe-paddle \
  PADDLE_API_KEY=your-paddle-api-key \
  PADDLE_ENVIRONMENT=sandbox
```

### 4.4 Deploy Modal Backend

```bash
cd modal_app
modal deploy soundscribe_backend.py
```

After deployment, Modal will show your endpoint URLs. Save the base URL (e.g., `https://your-username--soundscribe-backend-dev.modal.run`).

## 🔗 Step 5: Configure Supabase Database Webhook

To automatically trigger transcription when a file is uploaded:

1. Go to Supabase Dashboard → Database → Webhooks
2. Create a new webhook:
   - **Name:** Transcription Trigger
   - **Table:** `transcriptions`
   - **Events:** `INSERT`
   - **Type:** HTTP Request
   - **Method:** POST
   - **URL:** `https://your-modal-url/handle-supabase-webhook`
   - **HTTP Headers:**
     ```
     Content-Type: application/json
     ```
3. Save the webhook

## 🔧 Step 6: Local Environment Setup

### 6.1 Create .env.local

Copy `.env.example` to `.env.local` and fill in all values:

```bash
cp .env.example .env.local
```

Edit `.env.local` with your credentials:

```env
# Site Configuration
NEXT_PUBLIC_SITE_URL=http://localhost:3000

# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key

# Paddle (optional for MVP)
PADDLE_API_KEY=your-paddle-api-key
NEXT_PUBLIC_PADDLE_CLIENT_TOKEN=your-client-token
NEXT_PUBLIC_PADDLE_ENV=sandbox

# R2 Storage
R2_ACCOUNT_ID=your-account-id
R2_ACCESS_KEY_ID=your-access-key-id
R2_SECRET_ACCESS_KEY=your-secret-access-key
R2_BUCKET_NAME=soundscribe-media

# OpenAI
OPENAI_API_KEY=your-openai-api-key

# Modal (after deployment)
NEXT_PUBLIC_MODAL_BASE_URL=https://your-username--soundscribe-backend-dev.modal.run
```

### 6.2 Install Dependencies

```bash
pnpm install
```

### 6.3 Run Development Server

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🧪 Step 7: Test the MVP Flow

### 7.1 Sign Up

1. Go to `http://localhost:3000`
2. Click "Get Started Free"
3. Sign up with Google or email/password
4. Verify email if using email/password

### 7.2 Upload Audio

1. After login, you should be redirected or navigate to `/upload`
2. You should see "3 of 3 free transcriptions remaining"
3. Drag and drop an audio file (or click to browse)
   - Supported formats: MP3, WAV, M4A, MP4, WebM, OGG, FLAC
   - Max size: 25MB
4. File will upload (you'll see progress bar)
5. You'll be redirected to `/status/[id]`

### 7.3 Monitor Transcription

On the status page:
1. Status will show "Processing audio..."
2. Page polls every 2 seconds for updates
3. Modal backend downloads audio from R2
4. Whisper transcribes the audio
5. Transcript is uploaded back to R2
6. Status updates to "Completed"

### 7.4 Download Transcript

1. Once completed, you'll see "Transcription Complete!"
2. Click "Download Transcript" button
3. Transcript text file will open in a new tab

### 7.5 Test Free Tier Limit

1. Upload 2 more files (for a total of 3)
2. Try to upload a 4th file
3. You should see: "Monthly Limit Reached"
4. Message prompts upgrade to Pro

## 🐛 Troubleshooting

### Issue: Upload fails with "Failed to generate upload URL"

**Solution:**
- Check R2 credentials in `.env.local`
- Verify R2 bucket exists and name matches
- Check R2 API token has read/write permissions

### Issue: Transcription stuck on "Processing"

**Solution:**
- Check Modal logs: `modal app logs soundscribe-backend`
- Verify Modal secrets are configured correctly
- Check OpenAI API key is valid and has credits
- Verify Supabase webhook is configured correctly

### Issue: Can't download transcript

**Solution:**
- Check browser console for errors
- Verify R2 credentials in `.env.local`
- Check transcript file exists in R2 bucket

### Issue: "Unauthorized" errors

**Solution:**
- Check Supabase session is valid (try logging out and back in)
- Verify `SUPABASE_SERVICE_ROLE_KEY` in `.env.local`
- Check RLS policies in Supabase

## 📊 Monitoring

### Check Modal Logs

```bash
modal app logs soundscribe-backend
```

### Check Supabase Logs

1. Go to Supabase Dashboard → Logs
2. Filter by API or Postgres logs
3. Look for errors or slow queries

### Check R2 Storage

1. Go to Cloudflare R2 → Your bucket
2. Browse files in `audio/` and `transcripts/` folders
3. Verify files are being uploaded

## 🔐 Security Checklist

Before deploying to production:

- [ ] Enable Row Level Security (RLS) on all tables
- [ ] Use environment variables, never commit API keys
- [ ] Set up proper CORS headers for R2
- [ ] Enable rate limiting on API routes
- [ ] Configure Supabase auth rate limits
- [ ] Set up proper error logging (Sentry, etc.)
- [ ] Review and test all RLS policies
- [ ] Enable Paddle production mode
- [ ] Set up proper domain and SSL

## 🚢 Next Steps

MVP is complete! Here's what to build next:

**Phase 2 Features:**
- [ ] Transcription history page with search/filters
- [ ] Delete transcriptions
- [ ] Export formats (SRT, VTT for captions)
- [ ] Batch upload
- [ ] Enhanced UI with shadcn components
- [ ] Email notifications when transcription completes
- [ ] Team collaboration features
- [ ] API access for Pro users

**Production Deployment:**
1. Deploy Next.js to Vercel/Netlify
2. Point custom domain
3. Enable Paddle production mode
4. Set up monitoring and alerts
5. Launch! 🎉

## 📝 Notes

- **Free tier resets monthly** based on UTC timezone
- Users can only see their own transcriptions (RLS enforced)
- Transcription costs: ~$0.006/min via OpenAI Whisper
- R2 storage is very cheap (similar to S3 pricing)
- Modal cold starts may add 5-10s to first transcription

## 🆘 Need Help?

- Check `.clinerules` for development workflow
- Review code comments in source files
- Check Modal docs: https://modal.com/docs
- Check Supabase docs: https://supabase.com/docs
- Check OpenAI Whisper API: https://platform.openai.com/docs/guides/speech-to-text

---

**Built with Claude Code** 🤖
