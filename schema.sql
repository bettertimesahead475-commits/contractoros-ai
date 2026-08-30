-- ContractorOS AI — PostgreSQL schema
-- Run this in Supabase SQL Editor.

create extension if not exists pgcrypto;

create table if not exists organizations (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  legal_name text,
  phone text,
  email text,
  website text,
  address text,
  city text,
  province text default 'ON',
  postal_code text,
  timezone text not null default 'America/Toronto',
  logo_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists users (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references organizations(id) on delete cascade,
  auth_user_id uuid not null unique references auth.users(id) on delete cascade,
  first_name text,
  last_name text,
  email text,
  phone text,
  role text not null default 'VIEWER' check (role in ('OWNER','ADMIN','ESTIMATOR','PROJECT_MANAGER','FIELD','VIEWER')),
  active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists customers (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references organizations(id) on delete cascade,
  first_name text not null,
  last_name text not null,
  company_name text,
  email text,
  phone text,
  secondary_phone text,
  preferred_contact_method text default 'EMAIL',
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists properties (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references organizations(id) on delete cascade,
  customer_id uuid not null references customers(id) on delete cascade,
  address text not null,
  city text,
  province text,
  postal_code text,
  property_type text,
  year_built integer,
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists leads (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references organizations(id) on delete cascade,
  customer_id uuid references customers(id) on delete set null,
  source text not null default 'MANUAL',
  status text not null default 'NEW' check (status in ('NEW','CONTACTED','QUALIFIED','ESTIMATE_BOOKED','ESTIMATE_COMPLETED','QUOTE_SENT','FOLLOW_UP','WON','LOST','CLOSED')),
  service_type text not null,
  description text,
  urgency text,
  estimated_value numeric(12,2),
  assigned_to uuid references users(id) on delete set null,
  last_contacted_at timestamptz,
  next_followup_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists jobs (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references organizations(id) on delete cascade,
  customer_id uuid references customers(id) on delete set null,
  property_id uuid references properties(id) on delete set null,
  lead_id uuid references leads(id) on delete set null,
  job_number text,
  job_type text not null,
  status text not null default 'LEAD' check (status in ('LEAD','ESTIMATING','APPROVED','SCHEDULED','MATERIALS_ORDERED','IN_PROGRESS','ON_HOLD','COMPLETED','INVOICED','PAID','CANCELLED')),
  description text,
  scheduled_start timestamptz,
  scheduled_end timestamptz,
  assigned_to uuid references users(id) on delete set null,
  estimated_value numeric(12,2),
  actual_value numeric(12,2),
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists estimates (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references organizations(id) on delete cascade,
  customer_id uuid references customers(id) on delete set null,
  job_id uuid references jobs(id) on delete set null,
  estimate_number text,
  status text not null default 'DRAFT' check (status in ('DRAFT','SENT','FOLLOW_UP','APPROVED','REJECTED','EXPIRED')),
  subtotal numeric(12,2) not null default 0,
  tax numeric(12,2) not null default 0,
  discount numeric(12,2) not null default 0,
  total numeric(12,2) not null default 0,
  valid_until date,
  notes text,
  created_by uuid references users(id) on delete set null,
  approved_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists estimate_items (
  id uuid primary key default gen_random_uuid(),
  estimate_id uuid not null references estimates(id) on delete cascade,
  description text not null,
  quantity numeric(12,3) not null default 0,
  unit text,
  unit_price numeric(12,2) not null default 0,
  total numeric(12,2) not null default 0
);

create table if not exists appointments (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references organizations(id) on delete cascade,
  customer_id uuid references customers(id) on delete set null,
  lead_id uuid references leads(id) on delete set null,
  job_id uuid references jobs(id) on delete set null,
  title text not null,
  appointment_type text not null default 'ESTIMATE',
  start_time timestamptz not null,
  end_time timestamptz not null,
  location text,
  assigned_to uuid references users(id) on delete set null,
  status text not null default 'SCHEDULED',
  calendar_event_id text,
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists communications (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references organizations(id) on delete cascade,
  customer_id uuid references customers(id) on delete set null,
  lead_id uuid references leads(id) on delete set null,
  job_id uuid references jobs(id) on delete set null,
  channel text not null check (channel in ('EMAIL','SMS','PHONE','WEB','INTERNAL')),
  direction text not null check (direction in ('INBOUND','OUTBOUND')),
  subject text,
  body text,
  external_id text,
  status text,
  sent_at timestamptz,
  created_at timestamptz not null default now()
);

create table if not exists documents (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references organizations(id) on delete cascade,
  customer_id uuid references customers(id) on delete set null,
  job_id uuid references jobs(id) on delete set null,
  document_type text not null default 'OTHER',
  filename text not null,
  storage_path text,
  mime_type text,
  created_by uuid references users(id) on delete set null,
  created_at timestamptz not null default now()
);

create table if not exists tasks (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references organizations(id) on delete cascade,
  assigned_to uuid references users(id) on delete set null,
  customer_id uuid references customers(id) on delete set null,
  job_id uuid references jobs(id) on delete set null,
  title text not null,
  description text,
  priority text not null default 'MEDIUM' check (priority in ('LOW','MEDIUM','HIGH','URGENT')),
  status text not null default 'OPEN' check (status in ('OPEN','IN_PROGRESS','COMPLETED','CANCELLED')),
  due_at timestamptz,
  completed_at timestamptz,
  created_at timestamptz not null default now()
);

create table if not exists automation_rules (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references organizations(id) on delete cascade,
  name text not null,
  trigger_type text not null,
  conditions jsonb not null default '{}'::jsonb,
  actions jsonb not null default '[]'::jsonb,
  enabled boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists knowledge_documents (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references organizations(id) on delete cascade,
  title text not null,
  source_type text not null default 'MANUAL',
  content text not null,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists ai_conversations (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references organizations(id) on delete cascade,
  user_id uuid references auth.users(id) on delete set null,
  title text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists ai_messages (
  id uuid primary key default gen_random_uuid(),
  conversation_id uuid not null references ai_conversations(id) on delete cascade,
  role text not null check (role in ('SYSTEM','USER','ASSISTANT','TOOL')),
  content text not null,
  tool_calls jsonb,
  tool_results jsonb,
  created_at timestamptz not null default now()
);

create table if not exists ai_action_log (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references organizations(id) on delete cascade,
  user_id uuid references auth.users(id) on delete set null,
  agent_name text not null,
  action_type text not null,
  target_type text,
  target_id uuid,
  arguments jsonb not null default '{}'::jsonb,
  result jsonb not null default '{}'::jsonb,
  approval_required boolean not null default false,
  approved boolean not null default false,
  approved_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now()
);

create index if not exists idx_users_org on users(organization_id);
create index if not exists idx_customers_org on customers(organization_id);
create index if not exists idx_properties_customer on properties(customer_id);
create index if not exists idx_leads_org_status on leads(organization_id, status);
create index if not exists idx_jobs_org_status on jobs(organization_id, status);
create index if not exists idx_appointments_org_time on appointments(organization_id, start_time);
create index if not exists idx_tasks_org_due on tasks(organization_id, due_at);
create index if not exists idx_documents_org on documents(organization_id);
create index if not exists idx_communications_customer on communications(customer_id);

alter table organizations enable row level security;
alter table users enable row level security;
alter table customers enable row level security;
alter table properties enable row level security;
alter table leads enable row level security;
alter table jobs enable row level security;
alter table estimates enable row level security;
alter table estimate_items enable row level security;
alter table appointments enable row level security;
alter table communications enable row level security;
alter table documents enable row level security;
alter table tasks enable row level security;
alter table automation_rules enable row level security;
alter table knowledge_documents enable row level security;
alter table ai_conversations enable row level security;
alter table ai_messages enable row level security;
alter table ai_action_log enable row level security;

create or replace function public.my_organization_id()
returns uuid
language sql
stable
security definer
set search_path = public
as $$
  select organization_id from public.users where auth_user_id = auth.uid() and active = true limit 1;
$$;

-- RLS policy helper pattern.
do $$
declare
  t text;
begin
  foreach t in array array[
    'organizations','users','customers','properties','leads','jobs','estimates',
    'estimate_items','appointments','communications','documents','tasks',
    'automation_rules','knowledge_documents','ai_conversations','ai_messages','ai_action_log'
  ]
  loop
    execute format('drop policy if exists tenant_select on public.%I', t);
    execute format('drop policy if exists tenant_insert on public.%I', t);
    execute format('drop policy if exists tenant_update on public.%I', t);
    execute format('drop policy if exists tenant_delete on public.%I', t);
  end loop;
end $$;

create policy tenant_select on organizations for select using (id = public.my_organization_id());
create policy tenant_update on organizations for update using (id = public.my_organization_id());

create policy tenant_select on users for select using (organization_id = public.my_organization_id());
create policy tenant_insert on users for insert with check (organization_id = public.my_organization_id());
create policy tenant_update on users for update using (organization_id = public.my_organization_id());

create policy tenant_select on customers for select using (organization_id = public.my_organization_id());
create policy tenant_insert on customers for insert with check (organization_id = public.my_organization_id());
create policy tenant_update on customers for update using (organization_id = public.my_organization_id());
create policy tenant_delete on customers for delete using (organization_id = public.my_organization_id());

create policy tenant_select on properties for select using (organization_id = public.my_organization_id());
create policy tenant_insert on properties for insert with check (organization_id = public.my_organization_id());
create policy tenant_update on properties for update using (organization_id = public.my_organization_id());
create policy tenant_delete on properties for delete using (organization_id = public.my_organization_id());

create policy tenant_select on leads for select using (organization_id = public.my_organization_id());
create policy tenant_insert on leads for insert with check (organization_id = public.my_organization_id());
create policy tenant_update on leads for update using (organization_id = public.my_organization_id());
create policy tenant_delete on leads for delete using (organization_id = public.my_organization_id());

create policy tenant_select on jobs for select using (organization_id = public.my_organization_id());
create policy tenant_insert on jobs for insert with check (organization_id = public.my_organization_id());
create policy tenant_update on jobs for update using (organization_id = public.my_organization_id());
create policy tenant_delete on jobs for delete using (organization_id = public.my_organization_id());

create policy tenant_select on estimates for select using (organization_id = public.my_organization_id());
create policy tenant_insert on estimates for insert with check (organization_id = public.my_organization_id());
create policy tenant_update on estimates for update using (organization_id = public.my_organization_id());
create policy tenant_delete on estimates for delete using (organization_id = public.my_organization_id());

create policy tenant_select on estimate_items for select using (
  estimate_id in (select id from estimates where organization_id = public.my_organization_id())
);
create policy tenant_insert on estimate_items for insert with check (
  estimate_id in (select id from estimates where organization_id = public.my_organization_id())
);
create policy tenant_update on estimate_items for update using (
  estimate_id in (select id from estimates where organization_id = public.my_organization_id())
);
create policy tenant_delete on estimate_items for delete using (
  estimate_id in (select id from estimates where organization_id = public.my_organization_id())
);

create policy tenant_select on appointments for select using (organization_id = public.my_organization_id());
create policy tenant_insert on appointments for insert with check (organization_id = public.my_organization_id());
create policy tenant_update on appointments for update using (organization_id = public.my_organization_id());
create policy tenant_delete on appointments for delete using (organization_id = public.my_organization_id());

create policy tenant_select on communications for select using (organization_id = public.my_organization_id());
create policy tenant_insert on communications for insert with check (organization_id = public.my_organization_id());
create policy tenant_update on communications for update using (organization_id = public.my_organization_id());

create policy tenant_select on documents for select using (organization_id = public.my_organization_id());
create policy tenant_insert on documents for insert with check (organization_id = public.my_organization_id());
create policy tenant_update on documents for update using (organization_id = public.my_organization_id());
create policy tenant_delete on documents for delete using (organization_id = public.my_organization_id());

create policy tenant_select on tasks for select using (organization_id = public.my_organization_id());
create policy tenant_insert on tasks for insert with check (organization_id = public.my_organization_id());
create policy tenant_update on tasks for update using (organization_id = public.my_organization_id());
create policy tenant_delete on tasks for delete using (organization_id = public.my_organization_id());

create policy tenant_select on automation_rules for select using (organization_id = public.my_organization_id());
create policy tenant_insert on automation_rules for insert with check (organization_id = public.my_organization_id());
create policy tenant_update on automation_rules for update using (organization_id = public.my_organization_id());
create policy tenant_delete on automation_rules for delete using (organization_id = public.my_organization_id());

create policy tenant_select on knowledge_documents for select using (organization_id = public.my_organization_id());
create policy tenant_insert on knowledge_documents for insert with check (organization_id = public.my_organization_id());
create policy tenant_update on knowledge_documents for update using (organization_id = public.my_organization_id());
create policy tenant_delete on knowledge_documents for delete using (organization_id = public.my_organization_id());

create policy tenant_select on ai_conversations for select using (organization_id = public.my_organization_id());
create policy tenant_insert on ai_conversations for insert with check (organization_id = public.my_organization_id());
create policy tenant_update on ai_conversations for update using (organization_id = public.my_organization_id());

create policy tenant_select on ai_messages for select using (
  conversation_id in (select id from ai_conversations where organization_id = public.my_organization_id())
);
create policy tenant_insert on ai_messages for insert with check (
  conversation_id in (select id from ai_conversations where organization_id = public.my_organization_id())
);

create policy tenant_select on ai_action_log for select using (organization_id = public.my_organization_id());
create policy tenant_insert on ai_action_log for insert with check (organization_id = public.my_organization_id());

-- Storage bucket for company documents/photos.
insert into storage.buckets (id, name, public)
values ('company-documents', 'company-documents', false)
on conflict (id) do nothing;
