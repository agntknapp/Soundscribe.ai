# Modal Backend for Soundscribe
# Replaces Next.js API routes with Modal serverless functions

import modal
import os
from typing import Dict, Any
import hmac
import hashlib
import json

# Create Modal app
app = modal.App("soundscribe-backend")

# Define Modal image with dependencies
image = (
    modal.Image.debian_slim(python_version="3.11")
    .pip_install(
        "paddle-billing-client",  # Paddle Python SDK
        "supabase",                # Supabase Python client
        "fastapi",                 # For web endpoints
    )
)

# =============================================
# HELPER FUNCTIONS
# =============================================

def get_supabase_client():
    """Create Supabase client with service role key"""
    from supabase import create_client, Client

    url = os.environ["SUPABASE_URL"]
    key = os.environ["SUPABASE_SERVICE_ROLE_KEY"]

    return create_client(url, key)

def get_paddle_client():
    """Create Paddle client"""
    from paddle_billing import Client, Environment

    api_key = os.environ["PADDLE_API_KEY"]
    environment = Environment.SANDBOX if os.environ.get("PADDLE_ENVIRONMENT") == "sandbox" else Environment.PRODUCTION

    return Client(api_key, environment=environment)

def verify_paddle_signature(raw_body: str, signature: str, secret: str) -> bool:
    """Verify Paddle webhook signature"""
    try:
        # Paddle signature format: ts=timestamp;h1=signature
        parts = dict(part.split('=', 1) for part in signature.split(';'))
        timestamp = parts.get('ts', '')
        received_signature = parts.get('h1', '')

        # Create signed payload
        signed_payload = f"{timestamp}:{raw_body}"

        # Calculate expected signature
        expected_signature = hmac.new(
            secret.encode('utf-8'),
            signed_payload.encode('utf-8'),
            hashlib.sha256
        ).hexdigest()

        return hmac.compare_digest(expected_signature, received_signature)
    except Exception as e:
        print(f"Signature verification error: {e}")
        return False

# =============================================
# WEBHOOK HANDLER
# Processes Paddle webhook events
# =============================================

@app.function(
    image=image,
    secrets=[
        modal.Secret.from_name("soundscribe-paddle"),
        modal.Secret.from_name("soundscribe-supabase"),
    ],
    timeout=60,
)
@modal.web_endpoint(method="POST")
async def paddle_webhook(request: Dict[str, Any]):
    """
    Handle Paddle webhook events
    Verifies signature and syncs data to Supabase

    POST /paddle-webhook
    Body: Paddle webhook payload
    Headers: paddle-signature
    """
    from fastapi import Request, Response

    # Get raw body and signature
    raw_body = await request.body()
    signature = request.headers.get("paddle-signature", "")

    if not signature:
        return Response(content='{"error": "Missing signature"}', status_code=400)

    # Verify webhook signature
    webhook_secret = os.environ["PADDLE_WEBHOOK_SECRET"]
    if not verify_paddle_signature(raw_body.decode(), signature, webhook_secret):
        return Response(content='{"error": "Invalid signature"}', status_code=401)

    # Parse webhook data
    try:
        event_data = json.loads(raw_body)
    except json.JSONDecodeError:
        return Response(content='{"error": "Invalid JSON"}', status_code=400)

    event_type = event_data.get("event_type")

    # Process event
    try:
        supabase = get_supabase_client()

        if event_type in ["subscription.created", "subscription.updated"]:
            # Sync subscription data
            data = event_data.get("data", {})

            supabase.table("subscriptions").upsert({
                "subscription_id": data.get("id"),
                "subscription_status": data.get("status"),
                "price_id": data.get("items", [{}])[0].get("price", {}).get("id", ""),
                "product_id": data.get("items", [{}])[0].get("price", {}).get("product_id", ""),
                "scheduled_change": data.get("scheduled_change", {}).get("effective_at"),
                "customer_id": data.get("customer_id"),
            }).execute()

            print(f"✅ Synced subscription: {data.get('id')}")

        elif event_type in ["customer.created", "customer.updated"]:
            # Sync customer data
            data = event_data.get("data", {})

            supabase.table("customers").upsert({
                "customer_id": data.get("id"),
                "email": data.get("email"),
            }).execute()

            print(f"✅ Synced customer: {data.get('id')}")

        return {"received": True, "event_type": event_type}

    except Exception as e:
        print(f"❌ Error processing webhook: {e}")
        return Response(content=f'{{"error": "{str(e)}"}}', status_code=500)

# =============================================
# CHECKOUT CREATION
# Creates Paddle hosted checkout
# =============================================

@app.function(
    image=image,
    secrets=[
        modal.Secret.from_name("soundscribe-paddle"),
        modal.Secret.from_name("soundscribe-supabase"),
    ],
    timeout=30,
)
@modal.web_endpoint(method="POST")
async def create_checkout(data: Dict[str, Any]):
    """
    Create Paddle hosted checkout session

    POST /create-checkout
    Body: {
        "priceId": "pri_xxx",
        "quantity": 1,
        "email": "user@example.com" (optional)
    }

    Returns: {
        "success": true,
        "checkoutUrl": "https://...",
        "transactionId": "txn_xxx"
    }
    """
    from paddle_billing.Resources.Transactions import TransactionCreateItem

    try:
        price_id = data.get("priceId")
        quantity = data.get("quantity", 1)
        email = data.get("email")

        if not price_id:
            return {"error": "Price ID is required"}, 400

        # Create Paddle transaction
        paddle = get_paddle_client()

        transaction_data = {
            "items": [
                TransactionCreateItem(
                    price_id=price_id,
                    quantity=quantity
                )
            ]
        }

        # Add customer email if provided
        if email:
            transaction_data["customer_email"] = email

        # Add success URL
        success_url = os.environ.get("SITE_URL", "http://localhost:3000")
        transaction_data["checkout"] = {
            "settings": {
                "success_url": f"{success_url}/checkout/success"
            }
        }

        transaction = paddle.transactions.create(**transaction_data)

        if not transaction.checkout or not transaction.checkout.url:
            return {"error": "No checkout URL returned"}, 500

        print(f"✅ Created checkout: {transaction.id}")

        return {
            "success": True,
            "checkoutUrl": transaction.checkout.url,
            "transactionId": transaction.id,
        }

    except Exception as e:
        print(f"❌ Error creating checkout: {e}")
        return {"error": str(e)}, 500

# =============================================
# CUSTOMER PORTAL
# Creates Paddle customer portal session
# =============================================

@app.function(
    image=image,
    secrets=[
        modal.Secret.from_name("soundscribe-paddle"),
        modal.Secret.from_name("soundscribe-supabase"),
    ],
    timeout=30,
)
@modal.web_endpoint(method="POST")
async def create_portal_session(data: Dict[str, Any]):
    """
    Create Paddle customer portal session

    POST /create-portal-session
    Body: {
        "email": "user@example.com",
        "subscriptionId": "sub_xxx" (optional)
    }

    Returns: {
        "url": "https://vendors.paddle.com/...",
        "urls": {...} (all portal URLs)
    }
    """
    try:
        email = data.get("email")
        subscription_id = data.get("subscriptionId")

        if not email:
            return {"error": "Email is required"}, 400

        # Get customer_id from Supabase
        supabase = get_supabase_client()
        result = supabase.table("customers").select("customer_id").eq("email", email).single().execute()

        if not result.data:
            return {"error": "Customer not found"}, 404

        customer_id = result.data.get("customer_id")

        # Create portal session
        paddle = get_paddle_client()

        subscription_ids = [subscription_id] if subscription_id else []
        portal_session = paddle.customer_portal_sessions.create(
            customer_id=customer_id,
            subscription_ids=subscription_ids
        )

        # Get primary URL
        primary_url = None
        if portal_session.urls:
            primary_url = (
                portal_session.urls.get("general", {}).get("overview") or
                portal_session.urls.get("subscriptions", [{}])[0].get("update_payment_method")
            )

        print(f"✅ Created portal session for customer: {customer_id}")

        return {
            "url": primary_url,
            "urls": portal_session.urls,
        }

    except Exception as e:
        print(f"❌ Error creating portal session: {e}")
        return {"error": str(e)}, 500

# =============================================
# GET SUBSCRIPTIONS
# Fetch user subscriptions
# =============================================

@app.function(
    image=image,
    secrets=[
        modal.Secret.from_name("soundscribe-paddle"),
        modal.Secret.from_name("soundscribe-supabase"),
    ],
    timeout=30,
)
@modal.web_endpoint(method="GET")
async def get_subscriptions(email: str):
    """
    Get user subscriptions from Paddle

    GET /get-subscriptions?email=user@example.com

    Returns: {
        "data": [...subscriptions],
        "hasMore": false,
        "totalRecords": 1
    }
    """
    try:
        if not email:
            return {"error": "Email is required"}, 400

        # Get customer_id from Supabase
        supabase = get_supabase_client()
        result = supabase.table("customers").select("customer_id").eq("email", email).single().execute()

        if not result.data:
            return {
                "data": [],
                "hasMore": False,
                "totalRecords": 0,
            }

        customer_id = result.data.get("customer_id")

        # Fetch subscriptions from Paddle
        paddle = get_paddle_client()
        subscriptions = paddle.subscriptions.list(
            customer_id=[customer_id],
            per_page=20
        )

        # Convert to list
        subscription_list = list(subscriptions)

        print(f"✅ Fetched {len(subscription_list)} subscriptions for {email}")

        return {
            "data": [sub.dict() for sub in subscription_list],
            "hasMore": False,  # Simplified - not implementing pagination yet
            "totalRecords": len(subscription_list),
        }

    except Exception as e:
        print(f"❌ Error fetching subscriptions: {e}")
        return {"error": str(e)}, 500

# =============================================
# HEALTHCHECK
# Simple healthcheck endpoint
# =============================================

@app.function(image=image)
@modal.web_endpoint(method="GET")
async def health():
    """
    Healthcheck endpoint

    GET /health
    """
    return {
        "status": "healthy",
        "service": "soundscribe-backend",
        "version": "1.0.0"
    }
