# Transcription Module

Prototype pattern for compute jobs.
Flow:
1. Upload file → R2
2. Trigger Modal job
3. Modal webhook → Supabase update
4. Results → R2 + Supabase

