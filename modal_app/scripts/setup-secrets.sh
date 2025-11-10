#!/bin/bash
# Setup Modal secrets for Soundscribe backend

set -e

echo "🔐 Setting up Modal secrets..."
echo ""

# Check if .env.modal exists
if [ ! -f ".env.modal" ]; then
    echo "❌ .env.modal not found!"
    echo "   Copy .env.modal.example to .env.modal and fill in your values"
    exit 1
fi

# Load environment variables
set -a
source .env.modal
set +a

# Check required variables
REQUIRED_VARS=(
    "PADDLE_API_KEY"
    "PADDLE_ENVIRONMENT"
    "PADDLE_WEBHOOK_SECRET"
    "SUPABASE_URL"
    "SUPABASE_SERVICE_ROLE_KEY"
    "SITE_URL"
)

for var in "${REQUIRED_VARS[@]}"; do
    if [ -z "${!var}" ]; then
        echo "❌ Missing required variable: $var"
        exit 1
    fi
done

echo "✅ All required variables found"
echo ""

# Create Paddle secrets
echo "📦 Creating Paddle secrets..."
modal secret create soundscribe-paddle \
    PADDLE_API_KEY="$PADDLE_API_KEY" \
    PADDLE_ENVIRONMENT="$PADDLE_ENVIRONMENT" \
    PADDLE_WEBHOOK_SECRET="$PADDLE_WEBHOOK_SECRET" \
    --force

echo "✅ Paddle secrets created"
echo ""

# Create Supabase secrets
echo "📦 Creating Supabase secrets..."
modal secret create soundscribe-supabase \
    SUPABASE_URL="$SUPABASE_URL" \
    SUPABASE_SERVICE_ROLE_KEY="$SUPABASE_SERVICE_ROLE_KEY" \
    SITE_URL="$SITE_URL" \
    --force

echo "✅ Supabase secrets created"
echo ""

# List secrets to verify
echo "📋 Verifying secrets..."
modal secret list

echo ""
echo "✨ Secrets setup complete!"
echo ""
echo "Next steps:"
echo "1. Deploy functions: cd modal_app && modal deploy soundscribe_backend.py"
echo "2. Copy webhook URL and add to Paddle dashboard"
echo "3. Update NEXT_PUBLIC_MODAL_BASE_URL in your .env.local"
