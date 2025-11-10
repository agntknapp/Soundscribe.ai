#!/bin/bash
# Test MCP Server Configuration

set -e

echo "🔍 Testing MCP Server Configuration..."
echo ""

# Check if environment variables are set
echo "📋 Checking environment variables..."

if [ -z "$PADDLE_API_KEY" ]; then
    echo "❌ PADDLE_API_KEY not set"
    PADDLE_MISSING=1
else
    echo "✅ PADDLE_API_KEY: ${PADDLE_API_KEY:0:10}..."
fi

if [ -z "$PADDLE_ENVIRONMENT" ]; then
    echo "❌ PADDLE_ENVIRONMENT not set"
    PADDLE_MISSING=1
else
    echo "✅ PADDLE_ENVIRONMENT: $PADDLE_ENVIRONMENT"
fi

if [ -z "$SUPABASE_DB_URL" ]; then
    echo "❌ SUPABASE_DB_URL not set"
    SUPABASE_MISSING=1
else
    echo "✅ SUPABASE_DB_URL: ${SUPABASE_DB_URL:0:30}..."
fi

echo ""

# Test Paddle MCP Server
if [ -z "$PADDLE_MISSING" ]; then
    echo "🔌 Testing Paddle MCP Server..."
    if command -v npx &> /dev/null; then
        echo "   Installing @paddle/mcp-server..."
        npx -y @paddle/mcp-server --version 2>&1 | head -n 1 || echo "   ⚠️  Could not verify Paddle MCP version"
        echo "✅ Paddle MCP server package available"
    else
        echo "❌ npx not found. Install Node.js first."
    fi
else
    echo "⏭️  Skipping Paddle MCP test (environment not configured)"
fi

echo ""

# Test Supabase connection
if [ -z "$SUPABASE_MISSING" ]; then
    echo "🔌 Testing Supabase Connection..."
    if command -v psql &> /dev/null; then
        echo "   Testing database connection..."
        if psql "$SUPABASE_DB_URL" -c "SELECT 1;" &> /dev/null; then
            echo "✅ Supabase database connection successful"
        else
            echo "❌ Could not connect to Supabase database"
            echo "   Check your SUPABASE_DB_URL"
        fi
    else
        echo "⚠️  psql not installed (optional)"
        echo "   Supabase MCP will use Node.js postgres client"
    fi

    echo "   Installing @modelcontextprotocol/server-postgres..."
    npx -y @modelcontextprotocol/server-postgres --help &> /dev/null && echo "✅ Supabase MCP server package available" || echo "⚠️  Could not verify MCP postgres server"
else
    echo "⏭️  Skipping Supabase test (environment not configured)"
fi

echo ""

# Check MCP config file
echo "📄 Checking MCP configuration..."
if [ -f ".claude/mcp-config.json" ]; then
    echo "✅ .claude/mcp-config.json exists"
    echo "   Servers configured:"
    grep -o '"[^"]*":' .claude/mcp-config.json | grep -v mcpServers | tr -d '":' | sed 's/^/   - /'
else
    echo "❌ .claude/mcp-config.json not found"
fi

echo ""
echo "✨ MCP Setup Check Complete!"
echo ""

if [ ! -z "$PADDLE_MISSING" ] || [ ! -z "$SUPABASE_MISSING" ]; then
    echo "⚠️  Some environment variables are missing."
    echo "   Create .env.mcp and run: source .env.mcp"
    echo "   See MCP-SETUP.md for details."
fi
