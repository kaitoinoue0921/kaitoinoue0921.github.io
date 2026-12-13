# Study Map speed receiver

Dedicated Cloudflare Worker; never attach this to the private apps Worker. No database, storage, credential or user identity required. Upload bodies are discarded, not logged. Cloudflare itself may process IP and request metadata. Origin checking is not authentication; native approximate per-location rate limits are mandatory, not a global spending cap. Check account quotas and configure billing alerts/edge protections before public activation.

1. From this directory use Wrangler >=4.36.0, authenticate to the intended account and run `npx wrangler@4 deploy`. Confirm namespace IDs do not conflict with other Workers.
2. Verify the actual deployed HTTPS URL, OPTIONS CORS from https://kaitoinoue0921.github.io, GET /ping, POST /upload with exactly 1,000,000 random bytes (response {"bytes":1000000}), rejection of wrong origin, wrong size, methods and rate limits.
3. Only after tests pass, set `SPEED_UPLOAD_URL` in study-map/index.html to the verified HTTPS /upload endpoint. Leave blank otherwise. Ping uses /ping on that origin when enabled; otherwise uses the GitHub Pages endpoint.
4. Browser test both Wi-Fi and cancel/error cases; confirm upload/RTT history and existing download ranking. No changes to shared DB in this phase.
5. Disable by clearing URL and redeploying static site; remove Worker if needed.
