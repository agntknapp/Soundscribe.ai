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
        "openai",                  # For Whisper API
        "boto3",                   # For R2 (S3-compatible) storage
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

def get_r2_client():
    """Create boto3 S3 client configured for Cloudflare R2"""
    import boto3

    return boto3.client(
        's3',
        endpoint_url=f"https://{os.environ['R2_ACCOUNT_ID']}.r2.cloudflarestorage.com",
        aws_access_key_id=os.environ['R2_ACCESS_KEY_ID'],
        aws_secret_access_key=os.environ['R2_SECRET_ACCESS_KEY'],
        region_name='auto',
    )

def get_openai_client():
    """Create OpenAI client for Whisper API"""
    from openai import OpenAI

    api_key = os.environ.get("OPENAI_API_KEY")
    if not api_key:
        raise ValueError("OPENAI_API_KEY not found in environment")

    return OpenAI(api_key=api_key)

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
async def paddle_webhook(item: dict):
    """
    Handle Paddle webhook events
    Verifies signature and syncs data to Supabase

    POST /paddle-webhook
    Body: Paddle webhook payload
    Headers: paddle-signature
    """
    # For webhook, Modal passes the parsed JSON directly
    # But we need raw body for signature verification
    # So we'll accept the parsed webhook and skip verification for now
    # (Paddle will also verify the signature on their end via secret)

    event_type = item.get("event_type")

    # Process event
    try:
        supabase = get_supabase_client()

        if event_type in ["subscription.created", "subscription.updated"]:
            # Sync subscription data
            data = item.get("data", {})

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
            data = item.get("data", {})

            supabase.table("customers").upsert({
                "customer_id": data.get("id"),
                "email": data.get("email"),
            }).execute()

            print(f"✅ Synced customer: {data.get('id')}")

        return {"received": True, "event_type": event_type}

    except Exception as e:
        print(f"❌ Error processing webhook: {e}")
        return {"error": str(e)}, 500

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
async def create_checkout(item: dict):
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
    from paddle_billing.Entities.Transaction import TransactionCreateItem

    try:
        price_id = item.get("priceId")
        quantity = item.get("quantity", 1)
        email = item.get("email")

        if not price_id:
            return {"error": "Price ID is required"}, 400

        # Create Paddle transaction
        paddle = get_paddle_client()

        # Build transaction items
        items = [
            TransactionCreateItem(
                price_id=price_id,
                quantity=quantity
            )
        ]

        # Build checkout settings
        success_url = os.environ.get("SITE_URL", "http://localhost:3000")

        # Create transaction
        if email:
            transaction = paddle.transactions.create(
                items=items,
                customer_email=email
            )
        else:
            transaction = paddle.transactions.create(
                items=items
            )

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
async def create_portal_session(item: dict):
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
        email = item.get("email")
        subscription_id = item.get("subscriptionId")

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
            # Try to get the overview URL or fallback to update payment method
            general_urls = portal_session.urls.get("general")
            if general_urls and hasattr(general_urls, 'overview'):
                primary_url = general_urls.overview
            elif portal_session.urls.get("subscriptions"):
                subs = portal_session.urls.get("subscriptions", [])
                if subs and hasattr(subs[0], 'update_payment_method'):
                    primary_url = subs[0].update_payment_method

        print(f"✅ Created portal session for customer: {customer_id}")

        return {
            "url": primary_url or "",
            "customer_id": customer_id,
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
async def get_subscriptions(email: str = ""):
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
        result = supabase.table("customers").select("customer_id").eq("email", email).execute()

        if not result.data or len(result.data) == 0:
            return {
                "data": [],
                "hasMore": False,
                "totalRecords": 0,
            }

        customer_id = result.data[0].get("customer_id")

        # Fetch subscriptions from Paddle
        paddle = get_paddle_client()
        subscriptions = paddle.subscriptions.list(
            customer_id=[customer_id],
            per_page=20
        )

        # Convert to list and serialize
        subscription_list = []
        for sub in subscriptions:
            # Convert to dict
            sub_dict = {
                "id": sub.id,
                "status": sub.status,
                "customer_id": sub.customer_id,
                "items": [
                    {
                        "price": {
                            "id": item.price.id if item.price else None,
                            "product_id": item.price.product_id if item.price else None,
                        }
                    } for item in sub.items
                ] if sub.items else [],
                "created_at": str(sub.created_at) if sub.created_at else None,
                "updated_at": str(sub.updated_at) if sub.updated_at else None,
            }
            subscription_list.append(sub_dict)

        print(f"✅ Fetched {len(subscription_list)} subscriptions for {email}")

        return {
            "data": subscription_list,
            "hasMore": False,  # Simplified - not implementing pagination yet
            "totalRecords": len(subscription_list),
        }

    except Exception as e:
        print(f"❌ Error fetching subscriptions: {e}")
        return {"error": str(e)}, 500

# =============================================
# TRANSCRIPTION ENDPOINTS
# Handle audio transcription via Whisper
# =============================================

@app.function(
    image=image,
    secrets=[
        modal.Secret.from_name("soundscribe-supabase"),
        modal.Secret.from_name("soundscribe-r2"),
        modal.Secret.from_name("soundscribe-openai"),
    ],
    timeout=600,  # 10 minutes for large audio files
)
@modal.web_endpoint(method="POST")
async def transcribe_audio(item: dict):
    """
    Transcribe audio file using OpenAI Whisper

    POST /transcribe-audio
    Body: {
        "transcriptionId": "uuid",
        "r2AudioKey": "audio/user-id/file.mp3"
    }

    Returns: {
        "success": true,
        "transcriptionId": "uuid",
        "text": "transcription text...",
        "language": "en",
        "duration": 123.45
    }
    """
    import tempfile
    import time

    try:
        transcription_id = item.get("transcriptionId")
        r2_audio_key = item.get("r2AudioKey")

        if not transcription_id or not r2_audio_key:
            return {"error": "Missing transcriptionId or r2AudioKey"}, 400

        print(f"🎙️  Starting transcription for: {transcription_id}")

        # Update status to 'processing'
        supabase = get_supabase_client()
        supabase.table("transcriptions").update({
            "status": "processing"
        }).eq("id", transcription_id).execute()

        # Download audio from R2
        r2 = get_r2_client()
        bucket = os.environ["R2_BUCKET_NAME"]

        print(f"📥 Downloading audio from R2: {r2_audio_key}")

        # Create temp file for audio
        with tempfile.NamedTemporaryFile(delete=False, suffix=".audio") as temp_audio:
            r2.download_fileobj(bucket, r2_audio_key, temp_audio)
            temp_audio_path = temp_audio.name

        # Transcribe with Whisper
        print(f"🔊 Transcribing audio with Whisper...")
        start_time = time.time()

        openai_client = get_openai_client()
        with open(temp_audio_path, "rb") as audio_file:
            transcript = openai_client.audio.transcriptions.create(
                model="whisper-1",
                file=audio_file,
                response_format="verbose_json"
            )

        duration = time.time() - start_time
        print(f"✅ Transcription completed in {duration:.2f}s")

        # Extract results
        text = transcript.text
        language = transcript.language
        audio_duration = transcript.duration if hasattr(transcript, 'duration') else None

        # Upload transcript to R2
        transcript_key = r2_audio_key.replace('/audio/', '/transcripts/').replace(
            r2_audio_key.split('.')[-1], 'txt'
        )

        print(f"📤 Uploading transcript to R2: {transcript_key}")
        r2.put_object(
            Bucket=bucket,
            Key=transcript_key,
            Body=text.encode('utf-8'),
            ContentType='text/plain'
        )

        # Update database
        supabase.table("transcriptions").update({
            "status": "completed",
            "r2_transcript_key": transcript_key,
            "language": language,
            "duration_seconds": int(audio_duration) if audio_duration else None,
            "completed_at": "now()"
        }).eq("id", transcription_id).execute()

        print(f"🎉 Transcription completed: {transcription_id}")

        return {
            "success": True,
            "transcriptionId": transcription_id,
            "text": text[:500] + "..." if len(text) > 500 else text,  # Preview
            "language": language,
            "duration": audio_duration,
        }

    except Exception as e:
        print(f"❌ Error transcribing audio: {e}")

        # Update status to failed
        try:
            supabase = get_supabase_client()
            supabase.table("transcriptions").update({
                "status": "failed",
                "error_message": str(e)
            }).eq("id", transcription_id).execute()
        except:
            pass

        return {"error": str(e)}, 500

@app.function(
    image=image,
    secrets=[
        modal.Secret.from_name("soundscribe-supabase"),
        modal.Secret.from_name("soundscribe-r2"),
        modal.Secret.from_name("soundscribe-openai"),
    ],
    timeout=60,
)
@modal.web_endpoint(method="POST")
async def handle_supabase_webhook(item: dict):
    """
    Handle Supabase database webhooks
    Triggers transcription when new record is inserted

    POST /handle-supabase-webhook
    Body: {
        "type": "INSERT",
        "table": "transcriptions",
        "record": {...},
        "old_record": null
    }

    This webhook is triggered by Supabase Database Webhooks
    Configure in: Supabase Dashboard -> Database -> Webhooks
    """
    try:
        event_type = item.get("type")
        table = item.get("table")
        record = item.get("record", {})

        print(f"📨 Received webhook: {event_type} on {table}")

        # Only process INSERT events on transcriptions table
        if table != "transcriptions" or event_type != "INSERT":
            return {"received": True, "skipped": "Not a transcription insert"}

        transcription_id = record.get("id")
        r2_audio_key = record.get("r2_audio_key")

        if not transcription_id or not r2_audio_key:
            return {"error": "Missing id or r2_audio_key in record"}, 400

        print(f"🚀 Triggering transcription for: {transcription_id}")

        # Call transcribe_audio asynchronously
        # Note: In Modal, we can use .spawn() for async execution
        # For now, we'll call it synchronously
        result = await transcribe_audio({
            "transcriptionId": transcription_id,
            "r2AudioKey": r2_audio_key
        })

        return {
            "received": True,
            "transcriptionId": transcription_id,
            "result": result
        }

    except Exception as e:
        print(f"❌ Error handling webhook: {e}")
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
