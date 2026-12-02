# Fajr Campaign — Full-stack starter

বাংলা-প্রথম Next.js + Supabase starter project for Fajr Campaign.

## Included
- Responsive Bengali web UI and navigation
- Phone OTP sign-in UI (requires Supabase SMS provider configuration)
- Prayer report form and private Storage upload integration
- Published campaign listing
- Daily leaderboard view
- Basic profile and WhatsApp contact page
- Supabase SQL schema with Row Level Security starter policies

## Important: not production-ready yet
This is a functional development starter, not a finished deployed service. Before public launch:
1. Create a Supabase project and configure Phone Auth + an SMS provider.
2. Run `supabase/schema.sql` in Supabase SQL Editor.
3. Create a **private** Storage bucket named `prayer-reports` and configure folder ownership policies.
4. Implement admin roles and server-side admin routes before exposing campaign management or private report review.
5. Add profile registration/onboarding, profile photo upload, prayer-time calculations per user area, time-window validation, report edit workflow with a database trigger, and audited admin controls.
6. Review and harden RLS. The sample profile read policy exposes the fields in the table, so for strict privacy replace public table reads with a safe public profile view/RPC that excludes phone data and any private fields. Never put phone numbers in public tables/views.
7. Configure `NEXT_PUBLIC_ADMIN_WHATSAPP` only as a public contact number; changing it in production should be done through an admin-protected settings workflow.
8. Add privacy policy, terms, retention/deletion policy, abuse reporting and backups.
9. Test on real Android browsers and with multiple test accounts.

## Run locally
Install Node.js 20+ on a computer or use a cloud development environment:
```bash
npm install
cp .env.example .env.local
# Fill Supabase URL and anon key
npm run dev
```
Open http://localhost:3000

## Deploy
Push the project to GitHub, import it in Vercel, and add the `.env.example` variables in Vercel Project Settings. Deploy after Supabase is configured.

## Environment
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `NEXT_PUBLIC_SITE_URL`
- `NEXT_PUBLIC_ADMIN_WHATSAPP` (optional; public display/contact number only)

Do not commit `.env.local`, service-role keys, passwords, OTPs, or secrets to GitHub.
