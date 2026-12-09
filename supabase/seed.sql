-- Sample content for local development and preview deployments.
-- Prices, pincodes, settings and reviews are PLACEHOLDERS until the client
-- supplies real values (see the PRD's open questions). Reviews use the
-- literal name "[Customer name]" so no invented testimonial can pass as real.

-- Product claims follow the Kisna label: 100% pure, farm fresh, no
-- preservatives. Add breed, method or packaging claims only once confirmed.
insert into public.products (slug, name, name_hi, category, short_desc, description, highlights, details, badge, sort_order) values
('buffalo-ghee', 'Buffalo Ghee', 'भैंस का शुद्ध घी', 'ghee',
 'Pure buffalo ghee: rich, grainy and aromatic.',
 'Kisna pure buffalo ghee (शुद्ध म्हशीचे तूप). Rich, grainy and aromatic, with nothing added. 100% pure, farm fresh, no preservatives.',
 '[{"title":"100%","body":"Pure"},{"title":"Farm","body":"Fresh"},{"title":"Zero","body":"Preservatives"}]',
 '[{"title":"Ingredients","body":"Pure buffalo milk ghee. Nothing added."},{"title":"Storage","body":"Keep the lid closed, away from sunlight and moisture. Always use a clean, dry spoon. No refrigeration needed."}]',
 'Bestseller', 10),
('cow-ghee', 'Cow Ghee', 'गाय का घी', 'ghee',
 'Pure cow ghee, golden and aromatic.',
 'Pure cow ghee with nothing added. Golden, aromatic and grainy.',
 '[{"title":"100%","body":"Pure"},{"title":"Farm","body":"Fresh"},{"title":"Zero","body":"Preservatives"}]',
 '[{"title":"Ingredients","body":"Pure cow milk ghee. Nothing added."},{"title":"Storage","body":"Keep the lid closed, away from sunlight and moisture. Always use a clean, dry spoon. No refrigeration needed."}]',
 null, 20),
('fresh-milk', 'Fresh Milk', 'ताज़ा दूध', 'milk',
 'Farm-fresh milk, delivered in the morning.', null, '[]', '[]', null, 30),
('malai-paneer', 'Malai Paneer', 'मलाई पनीर', 'paneer',
 'Soft paneer made fresh every day.', null, '[]', '[]', 'Made daily', 40),
('matka-dahi', 'Matka Dahi', 'मटका दही', 'dahi',
 'Thick, creamy curd.', null, '[]', '[]', null, 50),
('white-makhan', 'White Makhan', 'सफ़ेद मक्खन', 'makhan',
 'Fresh white butter.', null, '[]', '[]', null, 60);

-- Photos bundled with the site (public/images). Paths starting with "/" are
-- served from the site; other paths are files in the product-images bucket.
insert into public.product_images (product_id, storage_path, alt, sort_order)
select p.id, i.path, i.alt, i.sort_order
from (values
  ('buffalo-ghee', '/images/buffalo-ghee-hero.webp', 'Jar of Kisna pure buffalo ghee on a wooden board', 1),
  ('buffalo-ghee', '/images/buffalo-ghee-table.webp', 'Kisna buffalo ghee with a brass bowl of grainy ghee', 2)
) as i(slug, path, alt, sort_order)
join public.products p on p.slug = i.slug;

insert into public.product_variants (product_id, label, price_paise, sku, is_default, sort_order)
select p.id, v.label, v.price_paise, v.sku, v.is_default, v.sort_order
from (values
  ('cow-ghee', '250 ml', 78000, 'GHEE-A2-250', false, 1),
  ('cow-ghee', '500 ml', 145000, 'GHEE-A2-500', true, 2),
  ('cow-ghee', '1 L', 275000, 'GHEE-A2-1000', false, 3),
  ('fresh-milk', '1 L', 11000, 'MILK-A2-1000', true, 1),
  ('malai-paneer', '200 g', 14000, 'PANEER-200', true, 1),
  ('buffalo-ghee', '500 ml', 85000, 'GHEE-BUF-500', true, 1),
  ('matka-dahi', '400 g', 9000, 'DAHI-400', true, 1),
  ('white-makhan', '200 g', 22000, 'MAKHAN-200', true, 1)
) as v(slug, label, price_paise, sku, is_default, sort_order)
join public.products p on p.slug = v.slug;

insert into public.banners (eyebrow, title, body, cta_label, cta_href, theme_variant, sort_order) values
('Winter ghee festival', 'Flat [10]% off every 1 L jar.',
 'Pure buffalo ghee, farm fresh. Use code [WINTER10] when you order.',
 'Shop ghee', '/products/buffalo-ghee', 'primary', 1),
('Coming soon', 'Fresh milk, every morning.',
 'Daily or alternate-day milk subscriptions, delivered fresh.',
 'Join the waitlist', '/order', 'surface', 2),
('Festive gifting', 'Gift a jar of gold.',
 'Pure ghee and white makhan in a festive gift box.',
 'Order a gift box', '/order', 'accent', 3);

insert into public.reviews (customer_name, city, product_id, rating, body, is_featured, published)
select '[Customer name]', r.city, p.id, 5, r.body, r.featured, true
from (values
  ('buffalo-ghee', 'Ahmedabad', true, 'Sample review. Replace with a real customer review shared with permission.'),
  ('malai-paneer', 'Pune', false, 'Sample review. Replace with a real customer review shared with permission.'),
  ('fresh-milk', 'Mumbai', false, 'Sample review. Replace with a real customer review shared with permission.')
) as r(slug, city, featured, body)
join public.products p on p.slug = r.slug;

insert into public.serviceable_pincodes (pincode, area, city) values
('411001', 'Camp (sample)', 'Pune'),
('411045', 'Baner (sample)', 'Pune');

insert into public.settings (key, value, is_public) values
('palette', '"kisna"', true),
-- Hero photo: a path in the product-images bucket, or a bundled /images/… path. Null = default photo.
('hero_image', 'null', true),
('announcement', '"Now taking orders — every order is confirmed personally on WhatsApp before dispatch."', true),
('whatsapp_number', '"910000000000"', true),
('batch', '{"number": "014", "churned_on": null}', true),
('contact', '{"phone": null, "email": null, "address": null}', true),
('fssai_licence', 'null', true),
('owner_email', '"owner@example.com"', false);
