# Soundscribe Setup Guide

## Architecture

This is a Next.js application using **Pages Router** with the following stack:

- **Frontend**: Next.js (Pages Router), React, Tailwind v4
- **Auth**: Supabase (Google OAuth + email/password)
- **Billing**: Paddle (hosted checkout + hosted subscriptions)
- **Storage**: Cloudflare R2 (media files & transcriptions)
- **AI Processing**: Modal (webhooks for transcription)
- **Database**: Supabase PostgreSQL with RLS

**Key Principles:**
- No middleware or edge functions
- Simple, transparent API routes (Node.js runtime)
- Hosted Paddle checkout (no inline checkout complexity)
- RLS for auth, no middleware layer

## Quick Start

### 1. Environment Setup

Copy the example environment file:
```bash
cp .env.example .env.local
```

Fill in your credentials:

#### Supabase
1. Create project at https://supabase.com
2. Go to Settings → API
3. Copy URL and anon key to `.env.local`
4. Enable Google OAuth in Authentication → Providers

#### Paddle
1. Create account at https://paddle.com
2. Go to Developer Tools → Authentication
3. Copy API key and client token
4. Set environment to `sandbox` for testing
5. Create products and prices in Catalog
6. Copy price IDs to `.env.local`

#### Webhook Configuration
1. In Paddle Dashboard → Notifications
2. Add endpoint: `https://your-domain.com/api/paddle-webhook`
3. Copy webhook secret to `.env.local`

### 2. Install Dependencies

```bash
pnpm install
```

### 3. Database Schema

Create these tables in Supabase:

```sql
-- Customers table
CREATE TABLE customers (
  customer_id TEXT PRIMARY KEY,
  email TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Subscriptions table
CREATE TABLE subscriptions (
  subscription_id TEXT PRIMARY KEY,
  subscription_status TEXT NOT NULL,
  price_id TEXT NOT NULL,
  product_id TEXT NOT NULL,
  customer_id TEXT REFERENCES customers(customer_id),
  scheduled_change TIMESTAMP,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE customers ENABLE ROW LEVEL SECURITY;
ALTER TABLE subscriptions ENABLE ROW LEVEL SECURITY;

-- RLS Policies (adjust based on your needs)
CREATE POLICY "Users can view their own customer data"
  ON customers FOR SELECT
  USING (email = auth.jwt() ->> 'email');

CREATE POLICY "Users can view their own subscriptions"
  ON subscriptions FOR SELECT
  USING (customer_id IN (
    SELECT customer_id FROM customers
    WHERE email = auth.jwt() ->> 'email'
  ));
```

### 4. Run Development Server

```bash
pnpm dev
```

Visit http://localhost:3000

## Pages & Routes

- `/` - Landing page
- `/pricing` - Pricing page with hosted checkout
- `/login` - Sign in (Google OAuth + email)
- `/signup` - Create account
- `/dashboard` - User dashboard with subscriptions
- `/checkout/success` - Post-checkout success page

## API Routes

### Authentication
- `GET/POST /api/auth/callback` - OAuth callback handler

### Paddle
- `POST /api/paddle-webhook` - Webhook receiver (syncs to Supabase)
- `POST /api/checkout/create` - Create hosted checkout session
- `POST /api/customer-portal` - Open Paddle customer portal
- `GET /api/subscriptions` - Get user subscriptions

## Webhook Events

The webhook handler (`/api/paddle-webhook`) processes these events:
- `subscription.created` - New subscription
- `subscription.updated` - Subscription changes
- `customer.created` - New customer
- `customer.updated` - Customer updates

Data is automatically synced to Supabase via `ProcessWebhook` class.

## Google OAuth Setup

1. Go to Supabase Dashboard → Authentication → Providers
2. Enable Google provider
3. Copy the callback URL
4. Create OAuth app in Google Cloud Console
5. Add callback URL to authorized redirects
6. Copy Client ID and Secret to Supabase

## Testing Paddle

1. Use sandbox environment initially
2. Test checkout flow: `/pricing` → Click "Get started"
3. Use Paddle test cards: https://developer.paddle.com/concepts/payment-methods/credit-debit-card#test-card-numbers
4. Webhook events will sync to Supabase automatically

## Production Checklist

- [ ] Switch Paddle to production environment
- [ ] Update `NEXT_PUBLIC_PADDLE_ENV=production`
- [ ] Get website approved in Paddle
- [ ] Update webhook URL to production domain
- [ ] Configure R2 buckets
- [ ] Set up Modal endpoints
- [ ] Enable Supabase RLS policies
- [ ] Configure CORS if needed
- [ ] Test full checkout flow

## Troubleshooting

### Checkout not working
- Check Paddle API key and client token
- Verify price IDs exist in Paddle catalog
- Check browser console for errors

### Webhooks not syncing
- Verify webhook secret matches Paddle
- Check webhook endpoint is accessible
- View logs in Paddle Dashboard → Notifications

### Auth issues
- Confirm Supabase URL and anon key
- Check Google OAuth credentials
- Verify redirect URLs match

## Next Steps

1. Configure R2 storage for media uploads
2. Set up Modal for AI transcription
3. Create file upload flow
4. Implement transcription processing
5. Add usage tracking and limits

## Support

For issues specific to:
- Paddle: https://developer.paddle.com
- Supabase: https://supabase.com/docs
- Modal: https://modal.com/docs
- Next.js: https://nextjs.org/docs
