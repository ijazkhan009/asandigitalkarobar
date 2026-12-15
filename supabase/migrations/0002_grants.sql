-- Run this once in the Supabase SQL Editor to fix "permission denied" errors.
-- (Also folded into 0001_init.sql so future fresh projects get this automatically.)

grant usage on schema public to anon, authenticated, service_role;
grant select, insert, update, delete on services to anon, authenticated, service_role;
grant select, insert, update, delete on testimonials to anon, authenticated, service_role;
grant select, insert, update, delete on clients to anon, authenticated, service_role;
grant select, insert, update, delete on site_settings to anon, authenticated, service_role;
grant select, insert, update, delete on contact_messages to anon, authenticated, service_role;
