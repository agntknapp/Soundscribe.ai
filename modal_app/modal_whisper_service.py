import os
import json
import time
import uuid
import tempfile
import logging
from typing import Dict, Any, Optional, Tuple, List

import modal
import requests

# Optional but used in several helper functions — importing at top-level
# makes missing-dependency errors obvious early and simplifies runtime
from supabase import create_client
from google.cloud import storage
from google.oauth2 import service_account

# faster-whisper and torch are used to load models
from faster_whisper import WhisperModel
import torch

# FastAPI helpers used by ASGI app
from fastapi import FastAPI, Header, HTTPException
from fastapi.middleware.cors import CORSMiddleware

# Setup Logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# Base image with GCS support
image = (
    modal.Image.from_registry(
        "nvidia/cuda:12.3.2-cudnn9-runtime-ubuntu22.04",
        add_python="3.11",
    )
    .apt_install(["ffmpeg", "git"])
    .uv_pip_install([
        "torch==2.5.1",
        "torchaudio==2.5.1",
        "faster-whisper==1.1.0",
        "requests>=2.32.0",
        "fastapi>=0.115.0",
        "soundfile==0.12.1",
        "supabase",
        "google-cloud-storage",
        "modal>=1.0",
    ])
)

app = modal.App("ai-launchpad-whisper-gcs", image=image)

# ------------------------------------------------------------------
# Secrets Management
# ------------------------------------------------------------------

# 1. Supabase Credentials
supabase_secret = modal.Secret.from_name("supabase-credentials")

# 2. Google Cloud Credentials (Custom Secret)
# We look for the secret named "soundscribe-ai"
# It MUST contain: "SERVICE_ACCOUNT_JSON" and "GCP_BUCKET_NAME"
app_secret = modal.Secret.from_name("soundscribe-ai")

# Bundle them
all_secrets = [supabase_secret, app_secret]

HF_CACHE_PATH = "/root/.cache/huggingface"
hf_cache = modal.Volume.from_name("hf-hub-cache", create_if_missing=True)

# Constants
DEFAULT_BUCKET_NAME = "soundscribemedia" 

ALLOWED_MODELS = {
    "tiny", "base", "small", "medium", "large", "large-v2", "large-v3",
    "large-v3-turbo", "distil-large-v3"
}
MAX_AUDIO_SIZE_BYTES = 5_368_709_120 # 5GB
DEFAULT_MODEL = "small"
DEFAULT_BEAM_SIZE = 1
DEFAULT_TEMPERATURE = 0.0
DEFAULT_VAD_FILTER = True

# ------------------------------------------------------------------
# GCS Helper Functions
# ------------------------------------------------------------------

def get_gcs_bucket():
    """Initialize GCS Client using SERVICE_ACCOUNT_JSON"""
    from google.cloud import storage
    from google.oauth2 import service_account
    
    # 1. Get the JSON string
    json_str = os.environ.get("SERVICE_ACCOUNT_JSON")
    if not json_str:
        # Fallback check in case it was named with GCP_ prefix previously
        json_str = os.environ.get("GCP_SERVICE_ACCOUNT_JSON")
        if not json_str:
            raise ValueError("Missing SERVICE_ACCOUNT_JSON environment variable")

    # 2. Parse the JSON content
    service_account_info = json.loads(json_str)
    credentials = service_account.Credentials.from_service_account_info(service_account_info)
    
    # 3. Create Client
    client = storage.Client(credentials=credentials, project=service_account_info['project_id'])
    
    # 4. Get Bucket
    bucket_name = os.environ.get("GCP_BUCKET_NAME", DEFAULT_BUCKET_NAME)
    return client.bucket(bucket_name)

def get_file_extension(filename: str) -> str:
    if '.' in filename:
        return filename.rsplit('.', 1)[1].lower()
    return 'mp3'

def upload_to_gcs(file_path: str, job_id: str, file_type: str, extension: str, content_type: str = None) -> Dict[str, Any]:
    """Upload file to GCS with FLAT structure: {job_id}_{type}.{ext}"""
    try:
        bucket = get_gcs_bucket()
        blob_name = f"{job_id}_{file_type}.{extension}"
        blob = bucket.blob(blob_name)

        if not content_type:
            mime_map = {
                'mp3': 'audio/mpeg', 'wav': 'audio/wav', 'mp4': 'audio/mp4',
                'm4a': 'audio/mp4', 'ogg': 'audio/ogg', 'flac': 'audio/flac',
                'json': 'application/json', 'txt': 'text/plain',
                'srt': 'application/x-subrip', 'vtt': 'text/vtt'
            }
            content_type = mime_map.get(extension, 'application/octet-stream')

        metadata = {
            'job_id': job_id,
            'file_type': file_type,
            'uploaded_at': time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime())
        }
        blob.metadata = metadata

        blob.upload_from_filename(file_path, content_type=content_type)
        
        public_url = f"https://storage.googleapis.com/{bucket.name}/{blob_name}"

        logger.info(f"✅ Uploaded to GCS: {blob_name}")
        return {
            'success': True,
            'key': blob_name,
            'url': public_url,
            'size_bytes': os.path.getsize(file_path)
        }
    except Exception as e:
        logger.error(f"❌ Upload failed: {e}")
        return {'success': False, 'error': str(e)}

def upload_text_to_gcs(content: str, job_id: str, file_type: str, extension: str) -> Dict[str, Any]:
    """Helper to upload text strings directly"""
    with tempfile.NamedTemporaryFile(mode='w', delete=False, encoding='utf-8') as tmp:
        tmp.write(content)
        tmp_path = tmp.name
    
    try:
        return upload_to_gcs(tmp_path, job_id, file_type, extension)
    finally:
        if os.path.exists(tmp_path):
            os.unlink(tmp_path)

def delete_job_files(job_id: str) -> Dict[str, Any]:
    """Delete all files for a job"""
    try:
        bucket = get_gcs_bucket()
        blobs = list(bucket.list_blobs(prefix=f"{job_id}_"))
        
        deleted = []
        for blob in blobs:
            blob.delete()
            deleted.append(blob.name)
            print(f"🗑️  Deleted: {blob.name}")
        
        return {'success': True, 'deleted': deleted, 'count': len(deleted)}
    except Exception as e:
        logger.error(f"❌ Delete failed: {e}")
        return {'success': False, 'error': str(e)}

# ------------------------------------------------------------------
# Logic & Utils
# ------------------------------------------------------------------

def now_ms() -> int:
    return int(time.time() * 1000)

def new_correlation_id() -> str:
    return f"corr_{uuid.uuid4().hex[:12]}"

def validate_request(item: Dict[str, Any]) -> Tuple[Optional[str], Optional[str]]:
    corr_id = item.get("metadata", {}).get("correlation_id") or new_correlation_id()
    if "audio_url" not in item:
        return ("Missing audio_url", corr_id)
    if not (item["audio_url"].startswith("https://") or item["audio_url"].startswith("http://")):
        return ("audio_url must be http(s)", corr_id)
    if "user_id" not in item:
        return ("Missing user_id", corr_id)
    if "job_id" not in item:
        return ("Missing job_id", corr_id)
    
    opt = item.get("options", {})
    model = opt.get("model", DEFAULT_MODEL)
    if model not in ALLOWED_MODELS:
        return (f"Invalid model '{model}'", corr_id)
    
    return (None, corr_id)

def http_download_to_disk(url: str, destination_path: str, timeout=(5, 15), max_bytes=MAX_AUDIO_SIZE_BYTES):
    """Streams download to disk to avoid Memory Errors on large files."""
    import requests
    downloaded_size = 0
    with requests.get(url, timeout=timeout, stream=True) as r:
        r.raise_for_status()
        with open(destination_path, 'wb') as f:
            for chunk in r.iter_content(chunk_size=8192): 
                downloaded_size += len(chunk)
                if downloaded_size > max_bytes:
                    raise ValueError(f"File exceeds max allowed size of {max_bytes} bytes")
                f.write(chunk)
    return downloaded_size

def transcribe_file(model, audio_path: str, opt: Dict[str, Any]) -> Tuple[List[Dict], Any]:
    beam_size = opt.get("beam_size", DEFAULT_BEAM_SIZE)
    best_of = 1 if beam_size == 1 else opt.get("best_of", 5)
    
    params = {
        "beam_size": beam_size,
        "best_of": best_of,
        "vad_filter": opt.get("vad_filter", DEFAULT_VAD_FILTER),
        "language": None if opt.get("language", "auto") == "auto" else opt.get("language"),
        "temperature": opt.get("temperature", DEFAULT_TEMPERATURE),
        "word_timestamps": opt.get("word_timestamps", False),
        "condition_on_previous_text": opt.get("condition_on_previous_text", False),
    }
    
    initial_prompt = opt.get("initial_prompt")
    if initial_prompt:
        params["initial_prompt"] = initial_prompt
    
    segments, info = model.transcribe(audio_path, **params)
    
    out = []
    for seg in segments:
        seg_dict = {"start": seg.start, "end": seg.end, "text": seg.text}
        if opt.get("word_timestamps", False) and hasattr(seg, 'words'):
            seg_dict["words"] = [
                {"word": w.word, "start": w.start, "end": w.end, "probability": w.probability}
                for w in seg.words
            ]
        out.append(seg_dict)
    
    return out, info

def format_timestamp(seconds: float) -> str:
    hours = int(seconds // 3600)
    minutes = int((seconds % 3600) // 60)
    secs = int(seconds % 60)
    millis = int((seconds % 1) * 1000)
    return f"{hours:02d}:{minutes:02d}:{secs:02d},{millis:03d}"

def segments_to_srt(segments: List[Dict]) -> str:
    lines = []
    for i, seg in enumerate(segments, 1):
        start = format_timestamp(seg['start'])
        end = format_timestamp(seg['end'])
        lines.append(f"{i}\n{start} --> {end}\n{seg['text']}\n")
    return "\n".join(lines)

def format_timestamp_vtt(seconds: float) -> str:
    hours = int(seconds // 3600)
    minutes = int((seconds % 3600) // 60)
    secs = int(seconds % 60)
    millis = int((seconds % 1) * 1000)
    return f"{hours:02d}:{minutes:02d}:{secs:02d}.{millis:03d}"

def segments_to_vtt(segments: List[Dict]) -> str:
    lines = ["WEBVTT\n"]
    for seg in segments:
        start = format_timestamp_vtt(seg['start'])
        end = format_timestamp_vtt(seg['end'])
        lines.append(f"{start} --> {end}\n{seg['text']}\n")
    return "\n".join(lines)

def record_job_in_supabase(supabase_client, result: Dict[str, Any], output_urls: Dict[str, str]) -> bool:
    try:
        data = {
            "job_id": result.get("job_id"),
            "user_id": result.get("user_id"),
            "model": result.get("model"),
            "language": result.get("language"),
            "duration_seconds": result.get("duration"),
            "transcription_text": result.get("text", ""),
            "processing_time_ms": result.get("metrics", {}).get("elapsed_ms"),
            "gpu_tier": result.get("gpu_tier"),
            "status": "completed",
            "completed_at": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime()),
            "media_url": output_urls.get("audio"),
            "srt_url": output_urls.get("srt"),
            "vtt_url": output_urls.get("vtt"),
            "txt_url": output_urls.get("txt"),
            "json_url": output_urls.get("json")
        }
        resp = supabase_client.table("transcription_jobs").upsert(data).execute()
        if resp and resp.data:
            print(f"✅ Saved to Supabase: job_id={data['job_id']}")
            return True
        return False
    except Exception as e:
        print(f"⚠️  Supabase error: {e}")
        return False

# ------------------------------------------------------------------
# Main Processor Class
# ------------------------------------------------------------------

class WhisperBatchProcessor:
    gpu_tier: str = "unknown"
    
    def __init__(self):
        self.model_cache = {}
        self.supabase_service_client = None

    @modal.enter()
    def load_dependencies(self):
        from supabase import create_client
        print(f"✅ [{self.gpu_tier}] Container starting...")
        self._load_model_by_name(DEFAULT_MODEL)
        
        try:
            supabase_url = os.environ["SUPABASE_URL"]
            supabase_key = os.environ["SUPABASE_SERVICE_ROLE_KEY"]
            self.supabase_service_client = create_client(supabase_url, supabase_key)
            print("✅ Supabase client created")
        except KeyError:
            print("⚠️ Supabase credentials not found")

    def _load_model_by_name(self, model_name: str):
        from faster_whisper import WhisperModel
        import torch
        
        if model_name in self.model_cache:
            return self.model_cache[model_name]
        
        print(f"🔄 Loading model: {model_name}")
        device = "cuda" if torch.cuda.is_available() else "cpu"
        compute_type = "float16" if device == "cuda" else "int8"
        
        model = WhisperModel(model_name, device=device, compute_type=compute_type, download_root=HF_CACHE_PATH)
        self.model_cache[model_name] = model
        print(f"✅ Model {model_name} loaded")
        return model

    def _transcribe_item(self, item: Dict[str, Any]) -> Dict[str, Any]:
        err, corr_id = validate_request(item)
        if err:
            return {"error": {"code": "INVALID_REQUEST", "message": err}, "correlation_id": corr_id}

        audio_url = item["audio_url"]
        opt = item.get("options", {})
        model_name = opt.get("model", DEFAULT_MODEL)
        user_id = item["user_id"]
        job_id = item.get("job_id", f"job_{corr_id}")
        original_filename = item.get("original_filename")

        t0 = now_ms()
        
        # 1. Download audio to temp file (Memory Safe)
        with tempfile.NamedTemporaryFile(suffix=".tmp", delete=False) as tmp_audio:
            audio_path = tmp_audio.name

        try:
            print(f"📥 [{corr_id}] Downloading audio...")
            http_download_to_disk(audio_url, audio_path)
            print(f"✅ [{corr_id}] Downloaded to {audio_path}")

            # 2. Upload to GCS
            ext = get_file_extension(original_filename) if original_filename else 'mp3'
            print(f"📤 [{corr_id}] Uploading to GCS: {job_id}_audio.{ext}")
            audio_result = upload_to_gcs(audio_path, job_id, "audio", ext)
            
            if not audio_result.get('success'):
                print(f"⚠️ [{corr_id}] Audio upload failed: {audio_result.get('error')}")

            # 3. Transcribe
            model = self._load_model_by_name(model_name)
            print(f"🎙️ [{corr_id}] Transcribing...")
            segments, info = transcribe_file(model, audio_path, opt)
            print(f"✅ [{corr_id}] Complete: {info.duration}s, {info.language}")

            # 4. Generate Outputs
            output_formats = opt.get("output_formats", ["srt", "text", "vtt"])
            output_content = {}
            output_urls = {}
            
            if audio_result.get('success'):
                output_urls['audio'] = audio_result.get('url')
            
            # Helper to upload text content
            def upload_text_helper(content, type_str, ext_str):
                return upload_text_to_gcs(content, job_id, type_str, ext_str)

            if "srt" in output_formats:
                srt_content = segments_to_srt(segments)
                output_content["srt"] = srt_content
                res = upload_text_helper(srt_content, "transcript", "srt")
                if res.get('success'): output_urls['srt'] = res.get('url')
                
            if "vtt" in output_formats:
                vtt_content = segments_to_vtt(segments)
                output_content["vtt"] = vtt_content
                res = upload_text_helper(vtt_content, "transcript", "vtt")
                if res.get('success'): output_urls['vtt'] = res.get('url')
                
            if "text" in output_formats:
                text_content = " ".join([seg['text'] for seg in segments])
                output_content["text"] = text_content
                res = upload_text_helper(text_content, "transcript", "txt")
                if res.get('success'): output_urls['txt'] = res.get('url')
            
            if "json" in output_formats:
                json_content = json.dumps({
                    "segments": segments,
                    "language": info.language,
                    "duration": info.duration
                }, indent=2)
                output_content["json"] = json_content
                res = upload_text_helper(json_content, "transcript", "json")
                if res.get('success'): output_urls['json'] = res.get('url')

            elapsed = now_ms() - t0
            
            result = {
                "job_id": job_id,
                "user_id": user_id,
                "gpu_tier": self.gpu_tier,
                "model": model_name,
                "language": info.language,
                "duration": info.duration,
                "segments": segments,
                "text": output_content.get("text", ""),
                "outputs": output_content,
                "output_urls": output_urls,
                "metrics": {
                    "elapsed_ms": elapsed,
                    "segments_count": len(segments),
                },
                "correlation_id": corr_id
            }
            
            # Save to Supabase
            if self.supabase_service_client:
                record_job_in_supabase(self.supabase_service_client, result, output_urls)
            
            print(f"✅ TRANSCRIPTION COMPLETE for {job_id}")
            return result

        except Exception as e:
            return {"error": {"code": "TRANSCRIPTION_FAILED", "message": str(e)}, "correlation_id": corr_id}
        finally:
            if os.path.exists(audio_path):
                os.unlink(audio_path)

    @modal.method()
    def process(self, item: Dict[str, Any]) -> Dict[str, Any]:
        corr_id = item.get("metadata", {}).get("correlation_id") or "unknown"
        print(f"🔥 Processing: {corr_id}")
        try:
            return self._transcribe_item(item)
        except Exception as e:
            print(f"❌ Error: {e}")
            return {"error": {"code": "ITEM_FAILED", "message": str(e)}, "correlation_id": corr_id}

# ------------------------------------------------------------------
# GPU Classes
# ------------------------------------------------------------------

@app.cls(
    gpu="L4",
    memory=8192,
    timeout=1800,
    secrets=all_secrets, 
    volumes={HF_CACHE_PATH: hf_cache},
)
class L4Processor(WhisperBatchProcessor):
    gpu_tier = "L4"

@app.cls(
    gpu="A10G",
    memory=16384,
    timeout=1800,
    secrets=all_secrets,
    volumes={HF_CACHE_PATH: hf_cache},
)
class A10GProcessor(WhisperBatchProcessor):
    gpu_tier = "A10G"

@app.cls(
    gpu="L40S",
    memory=16384,
    timeout=1800,
    secrets=all_secrets,
    volumes={HF_CACHE_PATH: hf_cache},
)
class L40SProcessor(WhisperBatchProcessor):
    gpu_tier = "L40S"

# ------------------------------------------------------------------
# Cleanup & API
# ------------------------------------------------------------------

@app.function(
    schedule=modal.Cron("0 2 * * *"),
    secrets=all_secrets
)
def cleanup_old_files():
    """Delete files older than 7 days"""
    from supabase import create_client
    from datetime import datetime, timedelta
    
    supabase = create_client(
        os.environ["SUPABASE_URL"],
        os.environ["SUPABASE_SERVICE_ROLE_KEY"]
    )
    
    cutoff = (datetime.utcnow() - timedelta(days=7)).isoformat()
    
    response = supabase.table("transcription_jobs")\
        .select("job_id")\
        .lt("completed_at", cutoff)\
        .execute()
    
    print(f"🗑️  Cleaning up {len(response.data)} old jobs...")
    
    for job in response.data:
        result = delete_job_files(job['job_id'])
        if result.get('success'):
            print(f"✅ Deleted {result['count']} files for job {job['job_id']}")

@app.function(secrets=all_secrets)
@modal.asgi_app()
def transcribe_audio():
    from fastapi import FastAPI, Header, HTTPException
    from fastapi.middleware.cors import CORSMiddleware
    from typing import Optional
    from supabase import create_client
    
    web_app = FastAPI()
    
    web_app.add_middleware(
        CORSMiddleware,
        allow_origins=["https://soundscribe.ai", "https://www.soundscribe.ai", "http://localhost:3000"],
        allow_credentials=True,
        allow_methods=["*"],
        allow_headers=["*"],
    )
    
    # Initialize classes
    l4_processor = L4Processor()
    a10g_processor = A10GProcessor()
    l40s_processor = L40SProcessor()
    
    supabase_url = os.environ.get("SUPABASE_URL")
    supabase_anon_key = os.environ.get("SUPABASE_ANON_KEY")
    supabase_auth_client = create_client(supabase_url, supabase_anon_key)
    
    @web_app.post("/transcribe")
    async def transcribe(item: Dict[str, Any], authorization: Optional[str] = Header(None)):
        token = authorization.replace("Bearer ", "").strip() if authorization else None
        if not token:
            raise HTTPException(status_code=401, detail={"error": "Missing token"})
        
        try:
            user_response = supabase_auth_client.auth.get_user(token)
            user = user_response.user
            if not user:
                raise Exception("Invalid user")
        except Exception:
            raise HTTPException(status_code=401, detail={"error": "Invalid token"})
        
        item["user_id"] = str(user.id)
        tier = item.get("gpu_tier", "L4")
        
        if tier == "L4":
            return l4_processor.process.remote(item)
        elif tier == "A10G":
            return a10g_processor.process.remote(item)
        elif tier == "L40S":
            return l40s_processor.process.remote(item)
        else:
            raise HTTPException(status_code=400, detail={"error": f"Invalid GPU tier: {tier}"})
    
    return web_app

@app.function()
@modal.asgi_app()
def health_check():
    from fastapi import FastAPI
    web_app = FastAPI()
    
    @web_app.get("/")
    async def health():
        return {
            "status": "healthy",
            "service": "soundscribe-transcription-gcs",
            "storage": "google-cloud-storage",
            "auto_cleanup": "7 days"
        }
    
    return web_app