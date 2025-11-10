# Quick Deploy Guide

## Step 1: Create .env.modal file

```bash
cd modal_app
cp .env.modal.example .env.modal
```

Then edit `.env.modal` with your actual values:

```bash
# Get from https://vendors.paddle.com/authentication
PADDLE_API_KEY=your_paddle_api_key_here

# Use "sandbox" for testing
PADDLE_ENVIRONMENT=sandbox

# Get from Paddle webhook settings (or use any random string for now)
PADDLE_WEBHOOK_SECRET=your_webhook_secret_here

# Get from Supabase dashboard > Settings > API
SUPABASE_URL=https://hwuyvgobrzysofkexfmw.supabase.co
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key_here

# Your frontend URL
SITE_URL=http://localhost:3000
```

## Step 2: Create Modal secrets

```bash
chmod +x scripts/setup-secrets.sh
./scripts/setup-secrets.sh
```

This will create two secrets:
- `soundscribe-paddle` - Paddle credentials
- `soundscribe-supabase` - Supabase credentials

## Step 3: Deploy to Modal

```bash
chmod +x scripts/deploy.sh
./scripts/deploy.sh
```

This will:
1. Deploy all 5 endpoints
2. Show you the webhook URLs
3. Save URLs to `endpoints.txt`

## Step 4: Test deployment

```bash
# Test health endpoint
curl https://your-modal-username--soundscribe-backend-health.modal.run
```

## Step 5: Configure Paddle webhook

1. Go to https://vendors.paddle.com/notifications
2. Add webhook endpoint: `https://your-modal-username--soundscribe-backend-paddle-webhook.modal.run`
3. Select events:
   - subscription.created
   - subscription.updated
   - customer.created
   - customer.updated

## Step 6: Update frontend

Copy the Modal base URL and add to your `.env.local`:

```bash
NEXT_PUBLIC_MODAL_BASE_URL=https://your-modal-username--soundscribe-backend
```

---

## If deployment fails

**Check secrets exist:**
```bash
modal secret list
```

You should see:
- soundscribe-paddle
- soundscribe-supabase

**View deployment logs:**
```bash
modal app logs soundscribe-backend
```

**Common issues:**

1. **"Secret not found"** - Run setup-secrets.sh again
2. **"Invalid API key"** - Check PADDLE_API_KEY in .env.modal
3. **"Import error"** - Modal image is building, wait 1-2 minutes and retry
4. **"Timeout"** - Increase timeout in function decorator

---

## Quick reference

**Redeploy after changes:**
```bash
modal deploy modal_app/soundscribe_backend.py
```

**View logs:**
```bash
modal app logs soundscribe-backend --follow
```

**Delete secrets (to recreate):**
```bash
modal secret delete soundscribe-paddle
modal secret delete soundscribe-supabase
```
