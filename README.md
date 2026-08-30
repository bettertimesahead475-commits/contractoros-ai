# ContractorOS AI

A Vercel-ready, multi-tenant AI office manager for roofing, exteriors, and other contractor businesses.

## Stack
- React + TypeScript + Vite
- Vercel serverless API routes
- Supabase Auth + PostgreSQL + Storage
- Google Gemini via `@google/genai`
- Tailwind CSS
- PostgreSQL Row Level Security (RLS)

## Included MVP
- Multi-tenant organizations and users
- Customers and properties
- Lead pipeline
- Jobs and estimates
- Appointments
- Tasks/follow-ups
- Communications
- Documents
- AI command center
- Controlled AI action logging
- Company knowledge base
- Automation rules
- Dashboard with operational priorities
- Supabase SQL schema and RLS policies
- Vercel deployment configuration

## 1. Install

```bash
npm install
```

## 2. Configure environment

Copy `.env.example` to `.env.local`:

```bash
cp .env.example .env.local
```

Required for production AI/database functionality:

- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY`
- `SUPABASE_URL`
- `SUPABASE_SERVICE_ROLE_KEY`
- `GEMINI_API_KEY`

Never expose `SUPABASE_SERVICE_ROLE_KEY` or `GEMINI_API_KEY` to the browser.

## 3. Create the database

Open Supabase SQL Editor and run:

```text
supabase/schema.sql
```

Then optionally run:

```text
supabase/seed.sql
```

The seed file is intended for development/demo data only.

## 4. Run locally

```bash
npm run dev
```

## 5. Build

```bash
npm run build
```

## 6. Deploy to Vercel

Push this folder to GitHub, import the repository into Vercel, and add the environment variables in Vercel Project Settings.

No custom server is required. The `api/` directory contains Vercel serverless functions.

## Important production notes

1. Configure Supabase Auth redirect URLs for your deployed Vercel domain.
2. Keep service-role credentials server-side only.
3. Review and customize company-specific pricing, warranty, communication, and approval policies before enabling autonomous external actions.
4. Start with draft-only email/SMS behavior. Add provider integrations only after the business workflow is verified.
5. AI-generated estimates and customer communications are drafts until an authorized user approves them.
