-- Explicit API grants. Some Supabase projects do not expose new tables and
-- functions to the API roles automatically; without these grants the site
-- cannot read products ("permission denied for table products") and shows
-- "Our products will be listed here soon". Safe to run more than once, and a
-- no-op where the grants already exist. Row-level security still decides
-- which rows each role sees.

grant usage on schema public to anon, authenticated, service_role;

-- Visitors and signed-in users: read the public catalogue (RLS filters rows).
grant select on
  public.products, public.product_variants, public.product_images,
  public.banners, public.reviews, public.serviceable_pincodes, public.settings
  to anon, authenticated;

-- Owners (authenticated + RLS): read orders, change only dashboard fields.
grant select on public.orders, public.order_items, public.order_events to authenticated;
grant update (status, payment_status, payment_method, cancel_reason, owner_note)
  on public.orders to authenticated;

-- The server (service role): everything, for placing orders, emails and admin work.
grant all on all tables in schema public to service_role;
grant all on all sequences in schema public to service_role;

-- Functions used by policies and the dashboard.
grant execute on function public.is_owner() to anon, authenticated, service_role;
grant execute on function public.order_matches_search(public.orders, text) to authenticated, service_role;
grant execute on function public.order_stats(timestamptz, timestamptz, text) to authenticated, service_role;
grant execute on function
  public.list_orders(timestamptz, timestamptz, text, public.order_status, integer, integer)
  to authenticated, service_role;
grant execute on function public.place_order(jsonb, jsonb, text) to service_role;

-- Trigger functions run as part of the write, but grant them to the server too.
grant execute on function public.set_updated_at() to service_role;
grant execute on function public.check_order_status_transition() to authenticated, service_role;
grant execute on function public.log_order_events() to authenticated, service_role;

-- Ask the API to reload its schema cache so the new grants apply at once.
notify pgrst, 'reload schema';
