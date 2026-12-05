-- Supabase's classic defaults: new tables, sequences and functions in public
-- are granted to anon, authenticated and service_role automatically.
-- scripts/test-db.sh skips this file when STRICT_GRANTS=1, to check that the
-- migrations grant everything they need themselves (projects with automatic
-- exposure turned off).
alter default privileges in schema public grant all on tables to anon, authenticated, service_role;
alter default privileges in schema public grant all on sequences to anon, authenticated, service_role;
alter default privileges in schema public grant execute on functions to anon, authenticated, service_role;
