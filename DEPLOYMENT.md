# Vercel + Supabase Deployment

## GitHub

From the project folder:

```bash
git init
git add .
git commit -m "Initial ContractorOS AI MVP"
git branch -M main
git remote add origin YOUR_GITHUB_REPOSITORY
git push -u origin main
```

## Vercel

1. Import the GitHub repository.
2. Framework preset: Vite.
3. Build command: `npm run build`.
4. Output directory: `dist`.
5. Add:
   - VITE_SUPABASE_URL
   - VITE_SUPABASE_ANON_KEY
   - SUPABASE_URL
   - SUPABASE_SERVICE_ROLE_KEY
   - GEMINI_API_KEY
   - GEMINI_MODEL
6. Deploy.

## Supabase

Run `supabase/schema.sql` in the SQL editor.

Create an Auth user. Then create the matching row in `public.users` using that Auth user's UUID.

## First production test

1. Open `/api/health`.
2. Sign-in integration should be added before exposing customer-specific data.
3. Verify tenant isolation.
4. Verify AI responses.
5. Verify audit log entries.
6. Keep external email/SMS in draft mode until provider integrations and approval rules are tested.

## Why there is a demo fallback

The frontend is deliberately usable immediately after a Vercel deployment, even before database/API credentials are entered. The dashboard shows non-production demo data in that state. Once Supabase is configured and a valid authenticated user is associated with an organization, the dashboard/API uses live records.
