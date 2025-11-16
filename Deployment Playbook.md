# Deployment Playbook: Cloudflare Pages + Doppler + OpenNext

This document defines the repeatable deployment template for all apps in our stack.  
It ensures durability, replicability, and onboarding clarity for future maintainers.

---

## 1. Repository Setup
- Create a new GitHub repository for the app.
- Connect the repo in **Cloudflare Pages → Create Project → Connect GitHub**.
- Configure build settings:
  - **Build command:** `npx opennextjs-cloudflare build`
  - **Output directory:** `.open-next`

---

## 2. Cloudflare Pages Settings
### Environment Variables
- Add `NEXT_PUBLIC_*` values for frontend configuration.
- Add secrets (API keys, DB URLs, etc.) synced from Doppler.

### Bindings
Declare R2 buckets and other resources:

```jsonc
"r2_buckets": [
  { "binding": "MEDIA_BUCKET", "bucket_name": "soundscribe" },
  { "binding": "NEXT_INC_CACHE_R2_BUCKET", "bucket_name": "soundscribe" }
]
