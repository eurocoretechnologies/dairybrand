-- Launch step 2: your real business details, sizes and delivery area.
-- EDIT every value marked «…» first, then run in the Supabase SQL Editor.
-- Run it again whenever something changes; it overwrites the old values.
-- Delete a line (or a whole block) to leave that setting as it is.

begin;

-- Business details (shown in the footer, contact page and policies).
insert into public.settings (key, value, is_public) values
  ('whatsapp_number', to_jsonb('«919812345678»'::text), true),          -- digits only, with 91
  ('owner_email',     to_jsonb('«owner@yourdomain.in»'::text), false),  -- receives new-order emails; never shown
  ('legal_name',      to_jsonb('«Registered business name»'::text), true),
  ('fssai_licence',   to_jsonb('«14-digit FSSAI number»'::text), true),
  ('contact', jsonb_build_object(
      'phone',   '«+91 98123 45678»',
      'email',   '«hello@yourdomain.in»',
      'address', '«Shop / farm address, City, State PIN»'), true),
  ('announcement', to_jsonb('Now taking orders — every order is confirmed personally on WhatsApp before dispatch.'::text), true),
  -- Delivery facts for product pages and the shipping policy (null = generic wording).
  ('delivery', jsonb_build_object(
      'areas',    '«Pune city and Pimpri-Chinchwad»',
      'timeline', '«Orders confirmed by 6 pm are delivered the next day.»',
      'charges',  '«Free delivery on orders above ₹500; ₹40 below that.»'), true),
  -- Optional: your story and a founder quote for the home page (null = default text).
  ('story', jsonb_build_object(
      'body',     null,
      'quote',    null,
      'quote_by', null), true)
on conflict (key) do update set value = excluded.value, is_public = excluded.is_public;

-- Sizes and prices of Buffalo Ghee. Prices are in paise: ₹850 = 85000.
-- The label in the photo says 100 ml; list every size you sell.
delete from public.product_variants
where product_id = (select id from public.products where slug = 'buffalo-ghee');

insert into public.product_variants (product_id, label, price_paise, sku, in_stock, is_default, sort_order)
select p.id, v.label, v.price_paise, v.sku, true, v.is_default, v.sort_order
from public.products p,
  (values
    ('«100 ml»', «20000», 'KISNA-BG-100', false, 1),
    ('«500 ml»', «85000», 'KISNA-BG-500', true,  2)
  ) as v(label, price_paise, sku, is_default, sort_order)
where p.slug = 'buffalo-ghee';

-- Delivery pincodes (6 digits). Orders from other pincodes still arrive,
-- flagged "not on delivery list" in the dashboard.
insert into public.serviceable_pincodes (pincode, area, city) values
  ('«411001»', '«Camp»', '«Pune»'),
  ('«411045»', '«Baner»', '«Pune»')
on conflict (pincode) do update set area = excluded.area, city = excluded.city, is_active = true;

-- Stop if any «…» value was left unedited (nothing above is saved).
do $$
begin
  if exists (select 1 from public.settings where value::text like '%«%')
     or exists (select 1 from public.product_variants where label like '%«%')
     or exists (select 1 from public.serviceable_pincodes where area like '%«%' or city like '%«%') then
    raise exception 'Some «…» values are still in the script. Replace them all, then run it again.';
  end if;
end $$;

commit;
