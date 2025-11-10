# MCP Server Setup for Soundscribe

This project uses Model Context Protocol (MCP) servers to enable AI assistants like Claude Code to directly interact with Paddle billing and Supabase database.

## 🔌 Configured MCP Servers

### 1. Paddle MCP Server
**Repository:** https://github.com/PaddleHQ/paddle-mcp-server

**Capabilities:**
- Query subscriptions, customers, transactions
- Create checkouts and customer portal sessions
- List products, prices, and discounts
- Cancel/update subscriptions
- Retrieve transaction history

**Configuration:**
```json
{
  "paddle": {
    "command": "npx",
    "args": ["-y", "@paddle/mcp-server"],
    "env": {
      "PADDLE_API_KEY": "your-paddle-api-key",
      "PADDLE_ENVIRONMENT": "sandbox" // or "production"
    }
  }
}
```

### 2. Supabase MCP Server (via Postgres)
**Package:** @modelcontextprotocol/server-postgres

**Capabilities:**
- Query tables (customers, subscriptions, etc.)
- Run SQL queries
- Inspect schema
- Read data with full SQL support

**Configuration:**
```json
{
  "supabase": {
    "command": "npx",
    "args": [
      "-y",
      "@modelcontextprotocol/server-postgres",
      "postgresql://postgres:[password]@[host]:5432/postgres"
    ]
  }
}
```

## 📋 Setup Instructions

### Step 1: Get Your Environment Variables

**Paddle:**
```bash
# From Paddle Dashboard -> Developer Tools -> Authentication
PADDLE_API_KEY=your_api_key
PADDLE_ENVIRONMENT=sandbox  # or production
```

**Supabase:**
```bash
# From Supabase Dashboard -> Settings -> Database -> Connection String
# Use the "Direct connection" string
SUPABASE_DB_URL=postgresql://postgres:[password]@db.[project-ref].supabase.co:5432/postgres
```

### Step 2: Set Environment Variables

**Option A: Add to your shell profile**
```bash
# Add to ~/.bashrc, ~/.zshrc, or ~/.profile
export PADDLE_API_KEY="your_api_key"
export PADDLE_ENVIRONMENT="sandbox"
export SUPABASE_DB_URL="postgresql://..."
```

**Option B: Use .env file (recommended)**
Create `.env.mcp` in project root:
```bash
PADDLE_API_KEY=your_api_key
PADDLE_ENVIRONMENT=sandbox
SUPABASE_DB_URL=postgresql://postgres:[password]@db.[project-ref].supabase.co:5432/postgres
```

Then load it before starting Claude Code:
```bash
source .env.mcp
claude-code
```

### Step 3: Verify Setup

The MCP servers are configured in `.claude/mcp-config.json`. Claude Code will automatically detect and load them when you:

1. Ask Claude to query Paddle data
2. Ask Claude to check Supabase tables
3. Use MCP-specific commands

## 🎨 Usage Examples

### Paddle Queries

```
You: "Show me all active subscriptions"
Claude: [Uses Paddle MCP to query subscriptions]

You: "What products do we have configured?"
Claude: [Uses Paddle MCP to list products]

You: "Create a checkout for price_id pri_123"
Claude: [Uses Paddle MCP to create checkout]
```

### Supabase Queries

```
You: "Show me the customers table schema"
Claude: [Uses Supabase MCP to describe table]

You: "How many subscriptions are active?"
Claude: [Uses Supabase MCP to run: SELECT COUNT(*) FROM subscriptions WHERE subscription_status = 'active']

You: "Find customer with email user@example.com"
Claude: [Uses Supabase MCP to query customers table]
```

## 🏗️ Integration with Your Architecture

Your current setup:
```
Next.js Pages (Frontend)
    ↓
Next.js API Routes (Current)
    ↓
Paddle SDK + Supabase Client
```

With MCP servers:
```
Next.js Pages (Frontend)
    ↓
Next.js API Routes (Current)
    ↓
Paddle SDK + Supabase Client

PLUS (in parallel):

Claude Code
    ↓
MCP Servers (Paddle + Supabase)
    ↓
Direct API access for development
```

**Benefits:**
- ✅ Debug billing issues directly from Claude Code
- ✅ Query database without writing SQL manually
- ✅ Test Paddle operations without UI
- ✅ Inspect data while developing
- ✅ Faster iteration on features

## 🔐 Security Notes

1. **Never commit credentials** to git
   - MCP config uses environment variables
   - Add `.env.mcp` to `.gitignore`

2. **Use sandbox for development**
   - Set `PADDLE_ENVIRONMENT=sandbox`
   - Test with sandbox credentials first

3. **Read-only for Supabase**
   - Consider using a read-only database user for MCP
   - Restrict permissions to necessary tables

## 🚀 Future: Modal + MCP

When you migrate to Modal endpoints, you can:

1. **Keep MCP for development** - Use MCP servers in Claude Code
2. **Modal for production** - Use Modal functions for app backend
3. **Best of both worlds** - Test with MCP, deploy with Modal

Example workflow:
```
Development:
Claude Code + MCP → Test queries directly

Production:
Next.js → Modal endpoints → Paddle/Supabase
```

## 📚 Additional Resources

- [Paddle MCP Server](https://github.com/PaddleHQ/paddle-mcp-server)
- [MCP Protocol Docs](https://modelcontextprotocol.io/)
- [Supabase Postgres MCP](https://github.com/modelcontextprotocol/servers/tree/main/src/postgres)

## 🐛 Troubleshooting

**MCP server not loading:**
```bash
# Check environment variables are set
echo $PADDLE_API_KEY
echo $SUPABASE_DB_URL

# Test Paddle MCP manually
npx -y @paddle/mcp-server

# Test Supabase connection
psql $SUPABASE_DB_URL
```

**Permission errors:**
- Ensure Supabase user has SELECT permissions
- Check RLS policies don't block service role

**Paddle API errors:**
- Verify API key is correct
- Check environment (sandbox vs production)
- Ensure key has necessary permissions
