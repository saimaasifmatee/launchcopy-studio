LaunchCopy Studio — Zero Investment MVP

What this is:
A static PWA web app for ecommerce sellers. It generates product descriptions, ad copy, captions, and AI creative prompts using the user's own Gemini API key.

Why this is 0-cost for the first version:
- Static site can be hosted on Cloudflare Pages free plan.
- No paid backend is required for MVP.
- Gemini API uses the user's own API key (BYOK), so you do not pay for every user's AI usage.

Files:
- index.html: main app page
- styles.css: black/white corporate theme
- app.js: Gemini API integration and UI logic
- manifest.json: PWA setup
- sw.js: basic offline cache
- icon.svg: app icon

Important:
Never put your personal paid API key inside public code. This MVP asks every user to add their own key in the browser.

Next upgrades:
- Add login system
- Add saved history
- Add premium tools
- Add manual payment page
- Add admin panel
