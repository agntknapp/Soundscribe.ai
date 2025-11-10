# Soundscribe Modal Backend

Python serverless functions running on Modal. Replaces Next.js API routes with transparent, scalable backend endpoints.

## 📦 Endpoints

All endpoints deployed at: `https://your-username--soundscribe-backend-{function}.modal.run`

### 1. **POST /paddle-webhook**
Handles Paddle webhook events, syncs to Supabase

**URL:** `https://your-username--soundscribe-backend-paddle-webhook.modal.run`

**Headers:**
- `paddle-signature` - Paddle webhook signature

**Body:** Paddle webhook payload

**Events handled:**
- `subscription.created`
- `subscription.updated`
- `customer.created`
- `customer.updated`

### 2. **POST /create-checkout**
Creates Paddle hosted checkout session

**URL:** `https://your-username--soundscribe-backend-create-checkout.modal.run`

**Body:**
```json
{
  "priceId": "pri_xxx",
  "quantity": 1,
  "email": "user@example.com"
}
```

**Returns:**
```json
{
  "success": true,
  "checkoutUrl": "https://...",
  "transactionId": "txn_xxx"
}
```

### 3. **POST /create-portal-session**
Creates Paddle customer portal session

**URL:** `https://your-username--soundscribe-backend-create-portal-session.modal.run`

**Body:**
```json
{
  "email": "user@example.com",
  "subscriptionId": "sub_xxx"
}
```

**Returns:**
```json
{
  "url": "https://vendors.paddle.com/...",
  "urls": {...}
}
```

### 4. **GET /get-subscriptions**
Fetch user subscriptions

**URL:** `https://your-username--soundscribe-backend-get-subscriptions.modal.run?email=user@example.com`

**Returns:**
```json
{
  "data": [...],
  "hasMore": false,
  "totalRecords": 1
}
```

### 5. **GET /health**
Healthcheck endpoint

**URL:** `https://your-username--soundscribe-backend-health.modal.run`

## 🚀 Setup & Deployment

### 1. Install Modal CLI

```bash
pip install modal
modal setup
```

### 2. Create Modal Secrets

**Paddle Secrets:**
```bash
modal secret create soundscribe-paddle \
  PADDLE_API_KEY="your_paddle_api_key" \
  PADDLE_ENVIRONMENT="sandbox" \
  PADDLE_WEBHOOK_SECRET="your_webhook_secret"
```

**Supabase Secrets:**
```bash
modal secret create soundscribe-supabase \
  SUPABASE_URL="https://wochhacwvxzlkczfnwlo.supabase.co" \
  SUPABASE_SERVICE_ROLE_KEY="your_service_role_key" \
  SITE_URL="https://your-domain.com"
```

### 3. Deploy to Modal

```bash
cd modal_app
modal deploy soundscribe_backend.py
```

This will:
- Build the container image
- Deploy all functions
- Output the webhook URLs

### 4. Update Paddle Webhook URL

Copy the webhook URL from deployment output:
```
https://your-username--soundscribe-backend-paddle-webhook.modal.run
```

Add it to Paddle Dashboard:
- Go to: https://vendors.paddle.com/notifications
- Click "Add endpoint"
- Paste the Modal webhook URL
- Select events: subscription.*, customer.*
- Save

### 5. Update Frontend

Update your Next.js pages to call Modal endpoints:

```typescript
// Instead of: fetch('/api/checkout/create')
// Use: fetch('https://your-username--soundscribe-backend-create-checkout.modal.run')

const MODAL_BASE_URL = process.env.NEXT_PUBLIC_MODAL_BASE_URL;

// Create checkout
const response = await fetch(`${MODAL_BASE_URL}/create-checkout`, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ priceId, email })
});
```

## 🧪 Local Development

### Run Functions Locally

```bash
# Serve all functions locally
modal serve soundscribe_backend.py

# Functions available at:
# http://localhost:8000/paddle-webhook
# http://localhost:8000/create-checkout
# etc.
```

### Test Webhook

```bash
# Test webhook with curl
curl -X POST http://localhost:8000/paddle-webhook \
  -H "paddle-signature: ts=123;h1=signature" \
  -H "Content-Type: application/json" \
  -d '{"event_type": "customer.created", "data": {"id": "ctm_test", "email": "test@example.com"}}'
```

### Test Checkout

```bash
curl -X POST http://localhost:8000/create-checkout \
  -H "Content-Type: application/json" \
  -d '{"priceId": "pri_xxx", "email": "test@example.com"}'
```

## 📊 Monitoring

### View Logs

```bash
# View recent logs
modal logs soundscribe-backend

# Follow live logs
modal logs soundscribe-backend --follow
```

### Check Function Status

```bash
modal app list
modal app show soundscribe-backend
```

## 🔐 Security

**Secrets Management:**
- ✅ All credentials stored in Modal secrets
- ✅ Never committed to git
- ✅ Encrypted at rest
- ✅ Only accessible to functions

**Webhook Verification:**
- ✅ HMAC signature validation
- ✅ Timestamp checking
- ✅ Rejects invalid signatures

## 🏗️ Architecture

```
Next.js Frontend
    ↓
Modal Endpoints (Python)
    ├─> Paddle API
    └─> Supabase Database

Paddle Webhooks
    ↓
Modal Webhook Handler
    ↓
Supabase (sync data)
```

**Benefits vs Next.js API Routes:**
- ✅ **Transparent** - Explicit function definitions
- ✅ **Fast** - 1-2s cold starts
- ✅ **Scalable** - Auto-scales to zero
- ✅ **Cost-effective** - Pay per execution
- ✅ **Observable** - Built-in logging
- ✅ **Testable** - Easy local development

## 🔄 Migration Checklist

- [ ] Deploy Modal functions
- [ ] Update Paddle webhook URL
- [ ] Set `NEXT_PUBLIC_MODAL_BASE_URL` in frontend
- [ ] Update frontend API calls
- [ ] Test checkout flow
- [ ] Test webhook syncing
- [ ] Remove old `/pages/api/*` routes (optional)

## 📚 Additional Resources

- [Modal Docs](https://modal.com/docs)
- [Paddle Python SDK](https://github.com/PaddleHQ/paddle-python-sdk)
- [Supabase Python Client](https://supabase.com/docs/reference/python/introduction)

## 🐛 Troubleshooting

**"Secret not found" error:**
```bash
# List secrets
modal secret list

# Recreate if needed
modal secret create soundscribe-paddle ...
```

**Webhook signature verification fails:**
- Check `PADDLE_WEBHOOK_SECRET` matches Paddle dashboard
- Verify raw body is used for signature (not parsed JSON)

**Supabase connection error:**
- Verify `SUPABASE_SERVICE_ROLE_KEY` is correct
- Check IP allowlist in Supabase (Modal IPs may need whitelisting)

**Import errors:**
- Check all dependencies in `modal.Image.pip_install()`
- Test locally first: `modal serve soundscribe_backend.py`
