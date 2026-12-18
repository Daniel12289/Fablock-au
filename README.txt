FABLOCK AI — VERCEL FRONTEND SOURCE

This is a Vite + React frontend prepared for deployment on Vercel.
The AI inference backend remains in your existing Floot project.

DEPLOY
1. Extract this ZIP.
2. Upload the folder to a GitHub repository.
3. Import that repository in Vercel. Framework: Vite. Build: npm run build. Output: dist.
4. In Vercel → Project → Settings → Environment Variables, add BOTH:
   FLOOT_BACKEND_URL = https://YOUR-PUBLISHED-FLOOT-APP-DOMAIN
   FABLOCK_PROXY_SECRET = the exact same long random secret you entered in Floot.
   Use the Floot app's production origin only (no /_api/chat path).
5. Redeploy after adding the environment variables.

CONNECTION
The browser calls /api/chat on the Vercel website. api/chat.ts securely proxies the
request to https://YOUR-FLOOT-APP-DOMAIN/_api/chat. This avoids browser CORS issues.
The Floot endpoint checks FABLOCK_PROXY_SECRET before accepting a request, then uses
the Hugging Face token stored in Floot resources as HF_TOKEN. The proxy secret must
match in Floot and Vercel. Do not add HF_TOKEN to Vercel, GitHub, or any frontend file.

IMPORTANT
The Floot backend must be published and its chat endpoint must be publicly callable.
The first Floot publish may show a confirmation/publish form. The app is not live
until the owner completes that form. The model provider may still return an error
if Qwen3-0.6B is unavailable through the Hugging Face Inference Providers account.

OWNER / VOICE FEATURES
The UI includes Daniel / FABLOCK TEC identity, browser speech input and speech
replies, busy mode, and opt-in one-hour check-ins. Browser check-ins only work
while the app tab remains open; this is not an always-on background assistant.
Speech uses the voices available on the visitor's device/browser, not Apple's Siri.
