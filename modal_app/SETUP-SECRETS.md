# Quick Setup Guide: Modal Secrets

## What You Need

**6 values total** to configure Modal secrets:

### 1. Paddle Configuration (3 values)

| Key | Where to Get It | Format |
|-----|----------------|--------|
| `PADDLE_API_KEY` | [Paddle Dashboard → Authentication](https://vendors.paddle.com/authentication) | `test_xxx` or `live_xxx` |
| `PADDLE_ENVIRONMENT` | N/A - Choose `sandbox` or `production` | `sandbox` |
| `PADDLE_WEBHOOK_SECRET` | Will get this AFTER deploying (see below) | `pdl_ntfset_xxx` |

### 2. Supabase Configuration (2 values)

| Key | Where to Get It | Format |
|-----|----------------|--------|
| `SUPABASE_URL` | [Supabase Dashboard → API Settings](https://supabase.com/dashboard/project/wochhacwvxzlkczfnwlo/settings/api) | `https://xxx.supabase.co` |
| `SUPABASE_SERVICE_ROLE_KEY` | Same page - **Service role key** (NOT anon) | `eyJhbGci...` (JWT token) |

### 3. Site Configuration (1 value)

| Key | Value |
|-----|-------|
| `SITE_URL` | `http://localhost:3000` (dev) or `https://your-domain.com` (prod) |

---

## Setup Steps

### Step 1: Create Your `.env.modal` File

```bash
cd modal_app
cp .env.modal.example .env.modal
```

### Step 2: Fill In What You Have Now

Open `.env.modal` and add these (you already have most of these):

```bash
# Paddle - Get from https://vendors.paddle.com/authentication
PADDLE_API_KEY=test_your_actual_key_here
PADDLE_ENVIRONMENT=sandbox
PADDLE_WEBHOOK_SECRET=will_add_this_later

# Supabase - Get from dashboard
SUPABASE_URL=https://wochhacwvxzlkczfnwlo.supabase.co
SUPABASE_SERVICE_ROLE_KEY=eyJhbGci...your_rotated_key_here

# Site
SITE_URL=http://localhost:3000
```

### Step 3: Deploy First Time (Without Webhook Secret)

```bash
# Setup secrets (webhook secret can be dummy for now)
./scripts/setup-secrets.sh

# Deploy to Modal
./scripts/deploy.sh
```

You'll get output like:
```
✅ paddle-webhook: https://your-username--soundscribe-backend-paddle-webhook.modal.run
✅ create-checkout: https://your-username--soundscribe-backend-create-checkout.modal.run
...
```

### Step 4: Configure Paddle Webhook

1. Copy the `paddle-webhook` URL from deployment output
2. Go to: [Paddle Notifications](https://vendors.paddle.com/notifications)
3. Click **"Add endpoint"**
4. Paste your Modal webhook URL
5. Select events:
   - `subscription.created`
   - `subscription.updated`
   - `customer.created`
   - `customer.updated`
6. Click **"Save"**
7. Copy the **Webhook Secret Key** shown (format: `pdl_ntfset_xxx`)

### Step 5: Update With Real Webhook Secret

```bash
# Edit .env.modal
nano .env.modal

# Add the real webhook secret:
PADDLE_WEBHOOK_SECRET=pdl_ntfset_xxx_from_paddle_dashboard

# Re-run setup to update Modal secrets
./scripts/setup-secrets.sh

# Redeploy
./scripts/deploy.sh
```

### Step 6: Update Frontend

Add to your `.env.local`:
```bash
NEXT_PUBLIC_MODAL_BASE_URL=https://your-username--soundscribe-backend
```

---

## Quick Reference: Where Everything Is

```
Paddle Dashboard:
├─ Authentication → Get API Key
└─ Notifications → Add webhook, Get webhook secret

Supabase Dashboard:
└─ Settings → API → Get URL & Service Role Key

Modal:
└─ Deploy outputs webhook URLs
```

---

## Values You Already Have

Based on your setup, you should have:

✅ **Supabase URL:** `https://wochhacwvxzlkczfnwlo.supabase.co`
✅ **Supabase Service Role Key:** (You rotated this - get new one from dashboard)
⏳ **Paddle API Key:** (Get from Paddle dashboard)
⏳ **Paddle Webhook Secret:** (Get after deploying to Modal)

---

## Testing

Once deployed, test with:

```bash
# Test healthcheck
curl https://your-username--soundscribe-backend-health.modal.run

# Test checkout creation
curl -X POST https://your-username--soundscribe-backend-create-checkout.modal.run \
  -H "Content-Type: application/json" \
  -d '{"priceId": "pri_xxx", "email": "test@example.com"}'
```

---

## Troubleshooting

**"Secret not found":**
```bash
modal secret list  # Check if secrets exist
```

**"Invalid API key":**
- Check you're using the right environment (sandbox vs production)
- Verify key format: `test_xxx` for sandbox, `live_xxx` for production

**"Webhook signature verification failed":**
- Make sure webhook secret in Modal matches Paddle dashboard
- Redeploy after updating: `./scripts/deploy.sh`
