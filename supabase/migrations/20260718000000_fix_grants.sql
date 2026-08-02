-- The original remote_schema dump created tables without the standard
-- Supabase role grants, so anon/authenticated hit "permission denied"
-- despite permissive RLS policies. Restore the expected grants.
grant usage on schema public to anon, authenticated, service_role;
grant all on all tables in schema public to anon, authenticated, service_role;
grant all on all sequences in schema public to anon, authenticated, service_role;
grant all on all functions in schema public to anon, authenticated, service_role;
