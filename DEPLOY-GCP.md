# Deploying Soundscribe.ai to GCP Cloud Run

This guide covers deploying Soundscribe.ai to Google Cloud Platform using Cloud Run.

## Prerequisites

1. **GCP Account** with billing enabled
2. **gcloud CLI** installed and authenticated
3. **Docker** (optional - Cloud Build handles this)
4. **Environment variables** ready (see `.env.production.example`)

## Quick Start

### 1. Set up GCP Project

```bash
# Set your project ID
export GCP_PROJECT_ID="your-project-id"

# Authenticate with GCP
gcloud auth login

# Set the project
gcloud config set project $GCP_PROJECT_ID

# Enable required APIs
gcloud services enable cloudbuild.googleapis.com
gcloud services enable run.googleapis.com
gcloud services enable containerregistry.googleapis.com
```

### 2. Configure Environment Variables

Cloud Run supports two ways to set environment variables:

#### Option A: Edit `cloudbuild.yaml` (for public variables)

```yaml
- '--set-env-vars'
- 'NODE_ENV=production,NEXT_PUBLIC_SUPABASE_URL=https://...'
```

#### Option B: Use Cloud Run Secrets (for sensitive data - RECOMMENDED)

```bash
# Create secrets in Secret Manager
echo -n "your-paddle-api-key" | gcloud secrets create paddle-api-key --data-file=-
echo -n "your-supabase-service-key" | gcloud secrets create supabase-service-key --data-file=-

# Grant Cloud Run access to secrets
gcloud secrets add-iam-policy-binding paddle-api-key \
  --member="serviceAccount:$GCP_PROJECT_ID@appspot.gserviceaccount.com" \
  --role="roles/secretmanager.secretAccessor"
```

Then update `cloudbuild.yaml`:

```yaml
- '--set-secrets'
- 'PADDLE_API_KEY=paddle-api-key:latest,SUPABASE_SERVICE_ROLE_KEY=supabase-service-key:latest'
```

### 3. Deploy

```bash
# Make deploy script executable (if not already)
chmod +x deploy.sh

# Deploy to Cloud Run
./deploy.sh production
```

Or manually:

```bash
gcloud builds submit --config cloudbuild.yaml
```

### 4. Verify Deployment

```bash
# Get the service URL
gcloud run services describe soundscribe-ai \
  --region=us-central1 \
  --format='value(status.url)'

# Test health endpoint
curl https://your-service-url.run.app/api/health
```

## Configuration Details

### Cloud Run Settings (in `cloudbuild.yaml`)

- **Region**: `us-central1` (change if needed)
- **Memory**: `1Gi` (increase for heavy workloads)
- **CPU**: `1` vCPU
- **Min instances**: `0` (scales to zero when idle)
- **Max instances**: `10` (adjust based on traffic)
- **Timeout**: `300s` (5 minutes)
- **Port**: `3000` (Next.js default)

### Customizing Deployment

Edit `cloudbuild.yaml` to change:

1. **Region**: Change `--region us-central1` to your preferred region
2. **Scaling**: Adjust `--min-instances` and `--max-instances`
3. **Resources**: Modify `--memory` and `--cpu`
4. **Authentication**: Change `--allow-unauthenticated` to `--no-allow-unauthenticated` for private services

## Environment Variables Checklist

Before deploying, ensure these are set:

### Required for Basic Functionality
- ✅ `NEXT_PUBLIC_SITE_URL` - Your Cloud Run URL
- ✅ `NEXT_PUBLIC_SUPABASE_URL` - Supabase project URL
- ✅ `NEXT_PUBLIC_SUPABASE_ANON_KEY` - Supabase anon key
- ✅ `SUPABASE_SERVICE_ROLE_KEY` - Supabase service role (SECRET)

### Required for Paddle Payments
- ✅ `PADDLE_API_KEY` - Paddle API key (SECRET)
- ✅ `PADDLE_ENV` - `production` or `sandbox`
- ✅ `NEXT_PUBLIC_PADDLE_CLIENT_TOKEN` - Paddle client token
- ✅ `NEXT_PUBLIC_PADDLE_ENV` - `production` or `sandbox`
- ✅ `PADDLE_NOTIFICATION_WEBHOOK_SECRET` - Webhook secret (SECRET)
- ✅ `NEXT_PUBLIC_PADDLE_PRICE_ID_*` - All price IDs

### Optional
- ⚪ `MODAL_TOKEN_ID` - Modal.com token (if using Modal backend)
- ⚪ `MODAL_TOKEN_SECRET` - Modal.com secret (SECRET)
- ⚪ `NEXT_PUBLIC_MODAL_BASE_URL` - Modal backend URL

## Continuous Deployment

### Option 1: Cloud Build Triggers (Recommended)

Set up automatic deployments on git push:

```bash
# Create a build trigger
gcloud builds triggers create github \
  --repo-name=Soundscribe.ai \
  --repo-owner=agntknapp \
  --branch-pattern="^main$" \
  --build-config=cloudbuild.yaml
```

### Option 2: GitHub Actions

Create `.github/workflows/deploy-gcp.yml`:

```yaml
name: Deploy to Cloud Run

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4

      - uses: google-github-actions/auth@v1
        with:
          credentials_json: ${{ secrets.GCP_SA_KEY }}

      - name: Deploy to Cloud Run
        run: gcloud builds submit --config cloudbuild.yaml
```

## Troubleshooting

### Build Fails

```bash
# Check build logs
gcloud builds list --limit=5
gcloud builds log [BUILD_ID]
```

### Service Won't Start

```bash
# Check Cloud Run logs
gcloud run services logs read soundscribe-ai --region=us-central1

# Check container health
gcloud run services describe soundscribe-ai --region=us-central1
```

### Environment Variables Not Working

```bash
# List current env vars
gcloud run services describe soundscribe-ai \
  --region=us-central1 \
  --format='value(spec.template.spec.containers[0].env)'

# Update env vars
gcloud run services update soundscribe-ai \
  --region=us-central1 \
  --set-env-vars="KEY=VALUE"
```

## Cost Optimization

Cloud Run pricing is based on:
- **Requests**: $0.40 per million requests
- **CPU/Memory**: Billed per 100ms of usage
- **Free tier**: 2 million requests/month, 360,000 GB-seconds

To minimize costs:
- Set `--min-instances=0` (scales to zero)
- Use appropriate memory/CPU (don't over-provision)
- Enable Cloud CDN for static assets

## Security Checklist

- ✅ Use Secret Manager for sensitive env vars
- ✅ Enable HTTPS only (Cloud Run default)
- ✅ Set up proper CORS headers
- ✅ Configure Supabase Row Level Security (RLS)
- ✅ Validate Paddle webhook signatures
- ✅ Use IAM for service-to-service authentication

## Next Steps

1. Set up custom domain: [Cloud Run Custom Domains](https://cloud.google.com/run/docs/mapping-custom-domains)
2. Configure Cloud CDN: [Cloud CDN Setup](https://cloud.google.com/cdn/docs/setting-up-cdn-with-serverless)
3. Set up monitoring: [Cloud Monitoring](https://cloud.google.com/run/docs/monitoring)
4. Configure alerts: [Cloud Alerting](https://cloud.google.com/monitoring/alerts)

## Support

- [Cloud Run Documentation](https://cloud.google.com/run/docs)
- [Next.js Deployment](https://nextjs.org/docs/deployment)
- [Cloud Build Documentation](https://cloud.google.com/build/docs)
