# ContractorOS AI Architecture

## Layers

1. Frontend — React/Vite dashboard.
2. API — Vercel serverless functions.
3. Orchestration — AI request routing and permission policy.
4. Data — Supabase PostgreSQL.
5. Storage — Supabase Storage.
6. AI — Gemini provider behind a small abstraction.
7. Automation — database-driven automation rules.

## Agent model

Use one orchestrator with specialized workers:

- Sales Agent — leads, estimates, quote pipeline.
- Customer Agent — customer communications and follow-ups.
- Operations Agent — jobs, scheduling, assignments.
- Document Agent — document extraction and generation.
- Knowledge Agent — company policy/FAQ retrieval.

Do not give the model unrestricted SQL access. Expose controlled business tools instead.

## Permission levels

READ
INTERNAL_WRITE
EXTERNAL_DRAFT
EXTERNAL_ACTION
FINANCIAL_CONTRACTUAL

Financial/contractual actions always require human authorization.

## First integrations

Recommended order:
1. Supabase
2. Gemini
3. Calendar provider
4. Email provider
5. SMS provider
6. Weather provider
7. Payment/invoicing provider

Keep provider adapters separate from business logic.
