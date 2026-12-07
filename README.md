# Fajr Campaign — Development starter

বাংলা-প্রথম Next.js + Supabase starter project for Fajr Campaign.

## Current implementation
- Next.js App Router with responsive Bengali-first home page and navigation
- Passwordless Email OTP login and profile onboarding UI
- Supabase browser client using `@supabase/ssr`
- Profile, prayer campaign selector, published campaign listing, daily leaderboard, contact page and protected admin dashboard
- Admin dashboard can create draft campaigns, publish/close campaigns and review recent private prayer reports with short-lived signed image links
- Admin RLS migration: `supabase/migrations/202612050001_admin_foundation.sql`
- Supabase SQL schema is currently kept at repository root as `schema.sql`

## Not production-ready yet
This branch is an in-progress development version. Do not use it for public registration or real prayer-report collection until the remaining items below are implemented and tested.

1. Configure `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` in the deployment environment. Never commit secrets.
2. Configure Supabase Email OTP and a production custom SMTP provider. Supabase default SMTP is for limited testing and is not suitable for unrestricted public delivery.
3. Add server-side session refresh and verified-user checks for protected routes.
4. Replace the starter profile read policy with a privacy-safe public profile view; never expose email, phone, private photos or report paths publicly.
5. Implement admin roles and server-side admin routes before enabling campaign creation or private report review.
6. Implement secure prayer-report submission, server-side prayer-time windows per user area, private photo storage policies, and an audited edit limit.
7. Implement separate Fajr and five-prayer progress calculations, streaks, transparent reward eligibility and fair leaderboard rules.
8. Add profile-photo upload with user-controlled visibility, privacy policy, terms, retention/deletion policy, abuse reporting and backups.
9. Test email confirmation and OTP verification, RLS, storage policies, Android browsers, and multiple test accounts.
10. Run a production build and fix all TypeScript/build errors before deployment.

## Run locally
Requires Node.js 20+:
```bash
npm install
cp .env.example .env.local
# Fill in Supabase URL and anon key locally
npm run dev
```

## Environment variables
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`

Do not commit `.env.local`, service-role keys, passwords, OTPs, SMTP credentials or other secrets to GitHub.


## Preview deployment
This README update triggers a fresh Vercel preview deployment for the `email-otp-setup` branch.
