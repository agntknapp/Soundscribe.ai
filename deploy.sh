#!/bin/bash

# Soundscribe.ai - GCP Cloud Run Deployment Script
# Usage: ./deploy.sh [environment]
# Example: ./deploy.sh production

set -e  # Exit on error

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Configuration
ENVIRONMENT=${1:-staging}
PROJECT_ID=${GCP_PROJECT_ID:-""}
REGION=${GCP_REGION:-"us-central1"}
SERVICE_NAME="soundscribe-ai"

# Banner
echo -e "${GREEN}"
echo "========================================="
echo "  Soundscribe.ai Cloud Run Deployment"
echo "========================================="
echo -e "${NC}"

# Validate GCP_PROJECT_ID is set
if [ -z "$PROJECT_ID" ]; then
  echo -e "${RED}Error: GCP_PROJECT_ID environment variable is not set${NC}"
  echo "Please set it with: export GCP_PROJECT_ID=your-project-id"
  exit 1
fi

echo -e "${YELLOW}Environment:${NC} $ENVIRONMENT"
echo -e "${YELLOW}Project ID:${NC} $PROJECT_ID"
echo -e "${YELLOW}Region:${NC} $REGION"
echo -e "${YELLOW}Service:${NC} $SERVICE_NAME"
echo ""

# Confirm deployment
read -p "Continue with deployment? (y/n) " -n 1 -r
echo
if [[ ! $REPLY =~ ^[Yy]$ ]]; then
  echo -e "${YELLOW}Deployment cancelled${NC}"
  exit 0
fi

# Set GCP project
echo -e "${YELLOW}Setting GCP project...${NC}"
gcloud config set project $PROJECT_ID

# Enable required APIs (first time only)
echo -e "${YELLOW}Ensuring required APIs are enabled...${NC}"
gcloud services enable cloudbuild.googleapis.com
gcloud services enable run.googleapis.com
gcloud services enable containerregistry.googleapis.com

# Submit build to Cloud Build
echo -e "${YELLOW}Submitting build to Cloud Build...${NC}"
gcloud builds submit \
  --config cloudbuild.yaml \
  --substitutions=_ENV=$ENVIRONMENT

# Get the Cloud Run URL
echo -e "${GREEN}Deployment complete!${NC}"
SERVICE_URL=$(gcloud run services describe $SERVICE_NAME \
  --region=$REGION \
  --format='value(status.url)')

echo ""
echo -e "${GREEN}=========================================${NC}"
echo -e "${GREEN}Service URL:${NC} $SERVICE_URL"
echo -e "${GREEN}Health Check:${NC} $SERVICE_URL/api/health"
echo -e "${GREEN}=========================================${NC}"

# Test health endpoint
echo ""
echo -e "${YELLOW}Testing health endpoint...${NC}"
sleep 3  # Give Cloud Run a moment to finish
curl -s $SERVICE_URL/api/health | jq . || echo "Health check failed (service may still be starting)"

echo ""
echo -e "${GREEN}✓ Deployment successful!${NC}"
