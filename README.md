# FirebaseLink Pro

Modern monetized URL shortener platform (ShrtFly/ShrinkMe-style) using **Next.js 15 + Firebase only backend**.

## Architecture
- Frontend: Next.js 15 (App Router), TypeScript, Tailwind CSS
- Backend: Firebase Cloud Functions (HTTP + scheduled)
- DB: Firestore (`users`, `links`, `visits`, `withdrawals`, `ads`, `settings`, `reports`, `api_keys`, `referrals`)
- Auth: Firebase Auth (email/password + Google OAuth + verification + reset)
- Storage: Firebase Storage for QR, avatars, ad assets, exports
- Queue/background: Cloud Tasks -> Cloud Functions (pattern documented; extend in functions)
- Hosting: Firebase Hosting

## Project Structure
- `app/` public pages, dashboards, admin, redirect endpoints
- `lib/` firebase clients, shared types
- `functions/src/` Cloud Functions: link creation, redirect, fraud scheduler
- `firestore.rules`, `storage.rules` security rules
- `tests/` unit tests

## Key Features Included
- Role model (`user`, `moderator`, `admin`)
- Link creation API, redirect pipeline, visit tracking
- Base fraud scheduled scanner
- Dashboard and admin routes scaffold
- Docker local run support
- Firebase emulator friendly config

## Setup
1. `cp .env.example .env.local`
2. Fill Firebase credentials.
3. Install deps: `npm install && (cd functions && npm install)`
4. Run app: `npm run dev`
5. Run emulators: `firebase emulators:start`

## Firestore Collections
- `users`: uid, profile, role, balances, referral data
- `links`: metadata, short code, monetization stats
- `visits`: clickstream + anti-fraud flags
- `withdrawals`: payout requests and states
- `ads`: placements and script payloads
- `settings`: payout rates, site configuration
- `reports`, `api_keys`, `referrals`: moderation and integrations

## Deployment
- Build Next.js: `npm run build`
- Deploy all Firebase services: `firebase deploy`
- Optional Cloudflare in front of Firebase Hosting for edge WAF/CDN.

## Security
- Firestore + Storage rules with role-based enforcement
- Add App Check in client and callable functions
- Add captcha verification in interstitial page flow
- Integrate Safe Browsing API before accepting URLs

## Roadmap Extensions
- Interstitial ad renderer with countdown + captcha
- Country CPM tables and payout engine
- Withdrawal workflow approval UI
- Full analytics charts (Recharts/Chart.js)
- Anti-bot heuristics, VPN detection, referrer trust scoring
