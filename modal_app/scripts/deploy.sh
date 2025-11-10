#!/bin/bash
# Deploy Soundscribe backend to Modal

set -e

echo "🚀 Deploying Soundscribe backend to Modal..."
echo ""

# Check if modal CLI is installed
if ! command -v modal &> /dev/null; then
    echo "❌ Modal CLI not found!"
    echo "   Install with: pip install modal"
    echo "   Setup with: modal setup"
    exit 1
fi

# Check if authenticated
if ! modal profile current &> /dev/null; then
    echo "❌ Not authenticated with Modal!"
    echo "   Run: modal setup"
    exit 1
fi

echo "✅ Modal CLI found and authenticated"
echo ""

# Check if secrets exist
echo "🔍 Checking secrets..."
if ! modal secret list | grep -q "soundscribe-paddle"; then
    echo "⚠️  Paddle secrets not found!"
    echo "   Run: ./scripts/setup-secrets.sh"
    exit 1
fi

if ! modal secret list | grep -q "soundscribe-supabase"; then
    echo "⚠️  Supabase secrets not found!"
    echo "   Run: ./scripts/setup-secrets.sh"
    exit 1
fi

echo "✅ Secrets found"
echo ""

# Deploy
echo "📦 Deploying functions..."
cd "$(dirname "$0")/.."
modal deploy soundscribe_backend.py

echo ""
echo "✨ Deployment complete!"
echo ""
echo "📋 Your webhook URLs:"
echo ""
modal app show soundscribe-backend | grep "Web endpoint"

echo ""
echo "Next steps:"
echo "1. Copy the paddle-webhook URL"
echo "2. Add it to Paddle Dashboard -> Notifications"
echo "3. Update NEXT_PUBLIC_MODAL_BASE_URL in your frontend .env.local"
echo ""
echo "Example .env.local entry:"
echo "NEXT_PUBLIC_MODAL_BASE_URL=https://your-username--soundscribe-backend"
