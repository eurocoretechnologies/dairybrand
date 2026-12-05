-- Projects with automatic exposure turned off: nothing new is granted to the
-- API roles, and functions are not executable by everyone.
alter default privileges in schema public revoke execute on functions from public;
