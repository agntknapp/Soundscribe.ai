# Supabase Database Setup

This directory contains database migrations for Soundscribe.

## Quick Start

### Option 1: Run in Supabase Dashboard (Recommended)

1. Go to your Supabase project: https://supabase.com/dashboard/project/wochhacwvxzlkczfnwlo
2. Click **SQL Editor** in the left sidebar
3. Click **New query**
4. Copy and paste the contents of `migrations/001_create_paddle_tables.sql`
5. Click **Run** (or press Cmd/Ctrl + Enter)
6. Verify success with the verification queries at the bottom

### Option 2: Run via psql (Command Line)

```bash
# Set your database URL
export SUPABASE_DB_URL="postgresql://postgres:1Loudcloud!@db.wochhacwvxzlkczfnwlo.supabase.co:5432/postgres"

# Run the migration
psql $SUPABASE_DB_URL -f supabase/migrations/001_create_paddle_tables.sql
```

### Option 3: Run via Supabase CLI

```bash
# Install Supabase CLI (if not already installed)
npm install -g supabase

# Link to your project
supabase link --project-ref wochhacwvxzlkczfnwlo

# Run migrations
supabase db push
```

## What Gets Created

### Tables

**`customers`**
- `customer_id` (TEXT, PRIMARY KEY) - Paddle customer ID
- `email` (TEXT, NOT NULL) - Customer email
- `created_at` (TIMESTAMP) - Auto-generated
- `updated_at` (TIMESTAMP) - Auto-updated on changes

**`subscriptions`**
- `subscription_id` (TEXT, PRIMARY KEY) - Paddle subscription ID
- `customer_id` (TEXT, FOREIGN KEY) - Links to customers table
- `subscription_status` (TEXT) - active, canceled, paused, etc.
- `price_id` (TEXT) - Paddle price ID
- `product_id` (TEXT) - Paddle product ID
- `scheduled_change` (TIMESTAMP) - For scheduled cancellations
- `created_at` (TIMESTAMP) - Auto-generated
- `updated_at` (TIMESTAMP) - Auto-updated on changes

### Indexes

- `idx_customers_email` - Fast email lookups
- `idx_subscriptions_customer_id` - Fast customer lookups
- `idx_subscriptions_status` - Filter by subscription status

### Row Level Security (RLS)

**Security enabled for both tables with policies:**

1. **Service role** (webhooks) - Full access to all data
2. **Authenticated users** - Can only view their own data based on email

### Triggers

- Auto-updates `updated_at` timestamp on row changes

## Verification

After running the migration, verify it worked:

```sql
-- Check tables exist
SELECT table_name FROM information_schema.tables
WHERE table_schema = 'public'
  AND table_name IN ('customers', 'subscriptions');

-- Should return 2 rows: customers, subscriptions
```

Or use the verification queries at the bottom of the migration file.

## Testing

Once tables are created, test with sample data:

```sql
-- Insert test customer
INSERT INTO customers (customer_id, email)
VALUES ('ctm_test_123', 'test@example.com');

-- Insert test subscription
INSERT INTO subscriptions (
  subscription_id,
  customer_id,
  subscription_status,
  price_id,
  product_id
) VALUES (
  'sub_test_123',
  'ctm_test_123',
  'active',
  'pri_test_monthly',
  'pro_test_product'
);

-- Query to verify
SELECT
  s.subscription_id,
  s.subscription_status,
  c.email
FROM subscriptions s
JOIN customers c ON s.customer_id = c.customer_id;

-- Clean up test data
DELETE FROM subscriptions WHERE subscription_id = 'sub_test_123';
DELETE FROM customers WHERE customer_id = 'ctm_test_123';
```

## Next Steps

After creating tables:

1. ✅ Tables created
2. Configure Paddle webhook URL: `https://your-domain.com/api/paddle-webhook`
3. Set `PADDLE_NOTIFICATION_WEBHOOK_SECRET` in your `.env.local`
4. Test webhook by creating a test subscription in Paddle sandbox
5. Verify data appears in Supabase tables

## Troubleshooting

**"Permission denied" error:**
- Make sure you're using the service role key
- Or run the SQL in Supabase Dashboard (already authenticated)

**Foreign key constraint error:**
- Ensure customers exist before inserting subscriptions
- Webhooks will create customers first automatically

**RLS blocking queries:**
- Service role bypasses RLS (used by webhooks)
- Frontend queries use authenticated user's email
- Check `auth.jwt() ->> 'email'` matches customer email

## Schema Updates

To modify the schema later, create a new migration:

```sql
-- supabase/migrations/002_add_user_id_column.sql
ALTER TABLE customers
ADD COLUMN user_id UUID REFERENCES auth.users(id);
```

Run new migrations the same way as the initial migration.
