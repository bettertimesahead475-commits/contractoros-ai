-- Development/demo seed.
-- Replace the placeholder auth user UUID with a real Supabase auth user before running.
-- This is intentionally conservative and does not create fake auth identities.

-- Example organization:
-- insert into organizations (name, email, city, province)
-- values ('Example Roofing & Exteriors', 'office@example.com', 'St. Thomas', 'ON');

-- After creating a user through Supabase Auth:
-- insert into users (organization_id, auth_user_id, first_name, last_name, email, role)
-- values ('ORG_UUID', 'AUTH_USER_UUID', 'Owner', 'User', 'owner@example.com', 'OWNER');
