-- Launch step 1: remove the sample content added by seed.sql.
-- Run ONCE in the Supabase SQL Editor before opening the site to the public.
-- Keeps: the Buffalo Ghee product (slug buffalo-ghee), its photos, settings,
-- orders and the owner login. Safe to run again (it only deletes samples).

begin;

-- Make sure the product we keep exists before deleting the others.
do $$
begin
  if not exists (select 1 from public.products where slug = 'buffalo-ghee') then
    raise exception 'No product with slug buffalo-ghee. Check the slug in Table Editor → products, then edit this script.';
  end if;
end $$;

-- 1. Every other product (their sizes and photos go with them). Past orders
--    keep their own copy of names and prices, so nothing in Orders changes.
delete from public.products where slug <> 'buffalo-ghee';

-- 2. The Buffalo Ghee product is live, with the label's claims.
update public.products
set is_active = true,
    badge = 'Bestseller',
    name_hi = 'भैंस का शुद्ध घी',
    short_desc = 'Pure buffalo ghee: rich, grainy and aromatic.',
    description = 'Kisna pure buffalo ghee (शुद्ध म्हशीचे तूप). Rich, grainy and aromatic, with nothing added. 100% pure, farm fresh, no preservatives.',
    highlights = '[{"title":"100%","body":"Pure"},{"title":"Farm","body":"Fresh"},{"title":"Zero","body":"Preservatives"}]',
    details = '[{"title":"Ingredients","body":"Pure buffalo milk ghee. Nothing added."},{"title":"Storage","body":"Keep the lid closed, away from sunlight and moisture. Always use a clean, dry spoon. No refrigeration needed."}]'
where slug = 'buffalo-ghee';

-- 3. Sample reviews (named "[Customer name]").
delete from public.reviews
where customer_name = '[Customer name]' or body like 'Sample review%';

-- 4. Sample banners (offers with placeholder codes and the sample slides).
delete from public.banners
where title like '%[%' or coalesce(body, '') like '%[%'
   or title in ('Fresh A2 milk, every morning.', 'Fresh milk, every morning.', 'Gift a jar of gold.');

-- 5. Sample delivery pincodes.
delete from public.serviceable_pincodes where area like '%(sample)%';

-- 6. The sample WhatsApp number and owner email (set real ones in step 2).
update public.settings set value = 'null'
where (key = 'whatsapp_number' and value = '"910000000000"')
   or (key = 'owner_email' and value = '"owner@example.com"');

-- 7. Colours from the logo.
insert into public.settings (key, value, is_public) values ('palette', '"kisna"', true)
on conflict (key) do update set value = excluded.value;

-- What is left (check these numbers in the results):
select
  (select count(*) from public.products) as products,              -- expect 1
  (select count(*) from public.product_variants) as sizes,          -- 1 or more
  (select count(*) from public.product_images) as photos,           -- 2 if you added them
  (select count(*) from public.banners) as banners,                  -- 0
  (select count(*) from public.reviews) as reviews,                  -- 0
  (select count(*) from public.serviceable_pincodes) as pincodes;    -- 0 until step 2

commit;
