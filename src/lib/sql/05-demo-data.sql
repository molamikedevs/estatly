-- =====================================================================
-- 05 Demo data                      Run it whenever the demo needs a reset
--
-- Puts the public demo back to a clean state. The demo logins are open to
-- everyone, so visitors can edit or delete anything. Run this file again:
-- - when a visitor has left the demo in a mess
-- - about once a month, because viewing dates are counted from today
--
-- WARNING: it deletes ALL listings, clients and viewings first.
-- Never run it on a database with real customers.
--
-- What it does:
-- 1. Agency settings
-- 2. Team: names and details, and turns off accounts not in the list
-- 3. Deletes the old listings, clients and viewings
-- 4. Photos: a short name for each photo, used by the listings below
-- 5. 24 listings, 14 clients and 27 viewings
--
-- Everything runs in one transaction: if one step fails, nothing changes.
-- Photo files are not touched, only the links to them.
-- =====================================================================

begin;

-- 1. Agency
update public.agencies
set name = 'Estatly',
    commission_rate = 2,
    contact_email = 'molamikedevs@gmail.com',
    contact_phone = '+971 50 000 0100',
    default_viewing_duration = 45
where id = 1;

-- 2. Team. The email is the login, so it finds the account and never changes
create temp table demo_team (
  email text, role text, full_name text, phone text, specialization text, bio text
) on commit drop;

insert into demo_team values
  ('admin-test@gmail.com', 'admin', 'Nadia Rahimi', '+971 50 000 0101', 'Agency director', 'Runs the agency and signs off every sale.'),
  ('manager-test@gmail.com', 'manager', 'Oliver Hart', '+971 50 000 0102', 'Sales and approvals', 'Checks each new listing before it goes live.'),
  ('agenttest@gmail.com', 'agent', 'Julia Marina', '+971 50 000 0103', 'Marina, Downtown and Palm homes', 'Helps buyers and tenants find a home near the water.'),
  ('foday@gmail.com', 'manager', 'Alhaji Foday', '+971 50 000 0104', 'Leasing', null),
  ('jamal@gmail.com', 'manager', 'Jamal Kelley', '+971 50 000 0105', 'Commercial property', null),
  ('dennis@gmail.com', 'manager', 'Dennis Rowe', '+971 50 000 0106', 'New developments', null),
  ('nazrin@gmail.com', 'agent', 'Nazrin Aliyeva', '+971 50 000 0107', 'Offices and investment', null),
  ('nura@gmail.com', 'agent', 'Nura Hassan', '+971 50 000 0108', 'Villas', null),
  ('cbah@gmail.com', 'agent', 'Chernor Bah', '+971 50 000 0109', 'Townhouses', null),
  ('danny@gmail.com', 'agent', 'Danny Brooks', '+971 50 000 0110', 'Rentals', null),
  ('moaina@gmail.com', 'agent', 'Moaina Karim', '+971 50 000 0111', 'Family homes', null);

update public.user_profiles p
set role = t.role,
    full_name = t.full_name,
    phone = t.phone,
    specialization = t.specialization,
    bio = t.bio,
    is_active = true
from demo_team t
where p.email = t.email;

-- Accounts that visitors added stay in the table, but can't sign in
update public.user_profiles
set is_active = false
where email not in (select email from demo_team);

-- The three demo photos. If a visitor replaced one, the old file is gone
-- and the app shows initials instead
update public.user_profiles p
set avatar = 'https://eiwvbazwblnhbodfupii.supabase.co/storage/v1/object/public/avatars/' || a.file
from (values
  ('admin-test@gmail.com', 'avatar-866a6e86-0587-49d9-ac7a-a93d8a7a7998-1781325625672.webp'),
  ('manager-test@gmail.com', 'avatar-cae93a76-1915-446b-9500-9f3b01523d87-1780033100493.webp'),
  ('agenttest@gmail.com', 'avatar-24cfdc59-7c74-4e00-97ae-d470424149af-1780035092650.webp')
) as a(email, file)
where p.email = a.email;

-- 3. Clear the old data
delete from public.viewings;
delete from public.clients;
delete from public.properties;

-- 4. Photos
create temp table demo_photos (name text primary key, url text not null) on commit drop;

insert into demo_photos
select name, 'https://images.unsplash.com/' || file || '?w=1400&q=75&auto=format'
from (values
  ('villa-mirror-pool', 'photo-1613490493576-7fde63acd811'),
  ('villa-veranda', 'photo-1564013799919-ab600027ffc6'),
  ('villa-garden-pool', 'photo-1512917774080-9991f1c4c750'),
  ('villa-dark', 'photo-1600585154340-be6161a56a0c'),
  ('block-dark', 'photo-1545324418-cc1a3fa10c00'),
  ('living-plants', 'photo-1502672260266-1c1ef2d93688'),
  ('living-red-chair', 'photo-1522708323590-d24dbb6b0267'),
  ('living-parquet', 'photo-1493809842364-78817add7ffb'),
  ('living-tan-sofa', 'photo-1554995207-c18c203602cb'),
  ('living-gallery', 'photo-1565182999561-18d7dc61c393'),
  ('living-open-kitchen', 'photo-1600607687939-ce8a6c25118c'),
  ('living-bookshelf', 'photo-1536376072261-38c75010e6c9'),
  ('stairs-oak', 'photo-1502005229762-cf1b2da7c5d6'),
  ('office-glass', 'photo-1497366754035-f200968a6e72'),
  ('office-open', 'photo-1577412647305-991150c7d163')
) as p(name, file);

insert into demo_photos
select name, 'https://eiwvbazwblnhbodfupii.supabase.co/storage/v1/object/public/property-images/' || file || '-unsplash.webp'
from (values
  ('villa-night', '6a5b6a50-04e6-473d-8b8c-a21df37cf517-arthur-baudry-4vioYQ9Nn9Y'),
  ('villa-white-pool', '6269c9ea-bcfe-41d2-b51a-820be3e559db-frames-for-your-heart-mR1CIDduGLc'),
  ('villa-lawn', 'ae39b38a-c00c-43bb-9980-b5239b573b16-point3d-commercial-imaging-ltd--45_-1tND3k'),
  ('block-white', '538b8e1f-5c93-4e9b-9b5b-33aaa7517da4-frames-for-your-heart-vbSRUrNm3Ik'),
  ('townhouse-night', '424dbb13-a06b-4dd8-8810-6dd92cd866d2-elite-prop-hmlP-v0vJ5o'),
  ('townhouse-wood', 'a88106d9-4915-4180-b900-c7960ab619f3-andre-francois-mckenzie-08uIUe2a9XY'),
  ('living-skyline', '78fa1e92-ee9b-4b9d-b79c-31086b9e938f-infinite-views-79NjpXDOJU8'),
  ('living-grey', '6a3bcd21-79da-4526-b603-7e6f7733d47c-lotus-design-n-print-wRzBarqn3hs'),
  ('living-coffee-table', '507ec07e-f032-414a-8829-696e83e2c701-francesca-tosolini-6japTIjUQoI'),
  ('living-bright', '3ccc19c0-5005-4481-9b79-8b4a1ac642dc-mitchell-luo-NgJUtBqfzJU'),
  ('living-bar', '6e582f85-f948-48ed-80d0-afb1cacc2259-quilia-mGZX2MOPR-s'),
  ('living-beige', '1bbd09b6-34fd-4703-8f6d-7f86c1879296-francesca-tosolini-tHkJAMcO3QE'),
  ('dining-wood', '913b93d9-6303-49a8-8dc9-af74e990c2de-francesca-tosolini-XAHSexPxSus'),
  ('bedroom', 'de2562fd-92d7-4cd8-a9db-ff0f11951eef-francesca-tosolini-hCU4fimRW-c'),
  ('kitchen-studio', 'fdc7fc25-4cd2-443c-86fd-f7103c73d5f9-backbone-p9TgKEDOaAg'),
  ('kitchen-island', '3a9839b6-4fc6-4267-91a3-e11d288715f9-aaron-huber-G7sE2S4Lab4'),
  ('kitchen-white', 'bd09a4f0-ffe6-4876-beea-9cefe1ef7c97-lotus-design-n-print-I58Xjx0zzBQ'),
  ('kitchen-stools', 'f1d4239e-4e25-4301-b905-d4ed4afaa4d4-aes-reuIAvaxUMk')
) as p(name, file);

-- 5a. Listings. The first photo is the main one
insert into public.properties (
  id, created_at, agent_id, title, description, listing_type, property_type,
  price, bedrooms, bathrooms, size_sqm, year_built, furnished,
  city, neighborhood, address, status, views_count,
  features, amenities, main_image, gallery_images
)
select
  l.id, now() - l.days_ago * interval '1 day', agent.user_id,
  l.title, l.description, l.listing_type, l.property_type,
  l.price, l.bedrooms, l.bathrooms, l.size_sqm, l.year_built, l.furnished,
  'Dubai', l.neighborhood, l.address, l.status, l.views,
  l.features, l.amenities, photos.urls[1], photos.urls
from (values
  (1, 8, 'agenttest@gmail.com', 'Villa with a mirror pool in Emirates Hills',
   'A two storey villa built around a dark tiled pool. Every living room opens to the terrace, and the outdoor kitchen is covered for summer evenings.',
   'sale', 'villa', 38500000, 5, 6, 780, 2019, false, 'Emirates Hills', 'Street 12, Emirates Hills', 'published', 46,
   array['Private pool', 'Outdoor kitchen', 'Maid room', 'Study'], array['Gated community', 'Covered parking', 'Security'],
   array['villa-mirror-pool', 'living-open-kitchen', 'kitchen-island', 'bedroom']),
  (2, 4, 'agenttest@gmail.com', 'Two bedroom with a skyline view in Dubai Marina',
   'A corner apartment with one long window over the skyline. Dark oak floors, a separate dining space and ten minutes on foot to the tram.',
   'rent', 'apartment', 185000, 2, 2, 118, 2018, true, 'Dubai Marina', 'Marina Walk, Dubai Marina', 'published', 38,
   array['Skyline view', 'Balcony', 'Built-in wardrobes'], array['Swimming pool', 'Gym', 'Concierge', 'Covered parking'],
   array['living-skyline', 'kitchen-white', 'bedroom']),
  (3, 15, 'agenttest@gmail.com', 'Furnished studio in Downtown Dubai',
   'A quiet studio with a real dining table and space for a reading chair. It comes furnished, so you can move in with a suitcase.',
   'rent', 'studio', 95000, 0, 1, 46, 2017, true, 'Downtown Dubai', 'Boulevard, Downtown Dubai', 'published', 52,
   array['City view', 'Built-in wardrobes'], array['Swimming pool', 'Gym', 'Concierge'],
   array['living-red-chair', 'kitchen-studio']),
  (4, 40, 'agenttest@gmail.com', 'White beach villa on Palm Jumeirah',
   'A white villa with a long pool and a roof terrace facing the sea. The main bedroom takes the whole upper corner.',
   'sale', 'villa', 62000000, 5, 6, 690, 2020, true, 'Palm Jumeirah', 'Frond K, Palm Jumeirah', 'under-offer', 97,
   array['Private pool', 'Roof terrace', 'Sea view', 'Maid room'], array['Beach access', 'Security', 'Covered parking'],
   array['villa-white-pool', 'living-open-kitchen', 'kitchen-white', 'dining-wood']),
  (5, 11, 'agenttest@gmail.com', 'Three bedroom penthouse in DIFC',
   'One open floor with the kitchen, dining and living room in a line, and a terrace behind sliding glass. A stone fireplace wall divides the space.',
   'sale', 'penthouse', 14800000, 3, 4, 325, 2016, true, 'DIFC', 'Gate Avenue, DIFC', 'published', 41,
   array['Terrace', 'Fireplace', 'Private lift'], array['Valet', 'Gym', 'Swimming pool', 'Concierge'],
   array['living-open-kitchen', 'kitchen-island', 'bedroom']),
  (6, 29, 'nazrin@gmail.com', 'Fitted office in Business Bay',
   'Four glass meeting rooms along one corridor, with a polished floor and black steel frames. Ready to use from the first day.',
   'rent', 'office', 240000, 0, 2, 180, 2018, true, 'Business Bay', 'Bay Square, Business Bay', 'published', 27,
   array['Meeting rooms', 'Glass partitions', 'Canal view'], array['Reception', 'Covered parking', 'Security'],
   array['office-glass']),
  (7, 52, 'nazrin@gmail.com', 'One bedroom apartment in JVC',
   'A compact apartment in a dark brick building with a wide balcony. Good for a first home, or to rent out.',
   'sale', 'apartment', 1050000, 1, 2, 72, 2021, false, 'Jumeirah Village Circle', 'District 13, Jumeirah Village Circle', 'published', 33,
   array['Balcony', 'Built-in wardrobes'], array['Swimming pool', 'Gym', 'Parking'],
   array['block-dark', 'living-coffee-table', 'kitchen-stools']),
  (8, 18, 'nura@gmail.com', 'Garden villa in Dubai Hills',
   'A dark timber villa set around an old tree. The ground floor is glass on the garden side, with a dining room for twelve.',
   'sale', 'villa', 17900000, 5, 6, 560, 2022, false, 'Dubai Hills Estate', 'Fairway Vistas, Dubai Hills Estate', 'published', 58,
   array['Garden', 'Glass facade', 'Maid room', 'Study'], array['Golf course', 'Parks', 'Security'],
   array['villa-dark', 'dining-wood', 'kitchen-island', 'bedroom']),
  (9, 48, 'danny@gmail.com', 'Two bedroom apartment in Dubai Hills',
   'Herringbone floors, white walls and morning light in both bedrooms. The park and the mall are across the road.',
   'rent', 'apartment', 165000, 2, 2, 105, 2021, false, 'Dubai Hills Estate', 'Park Heights, Dubai Hills Estate', 'under-offer', 44,
   array['Park view', 'Balcony', 'Wood floors'], array['Swimming pool', 'Gym', 'Play area'],
   array['living-parquet', 'kitchen-white', 'bedroom']),
  (10, 76, 'agenttest@gmail.com', 'One bedroom apartment in City Walk',
   'A high ceiling, a green feature wall and an open kitchen. Shops and cafes are at the front door.',
   'rent', 'apartment', 150000, 1, 2, 78, 2019, true, 'City Walk', 'Building 8, City Walk', 'rented', 61,
   array['High ceiling', 'Open kitchen'], array['Swimming pool', 'Gym', 'Covered parking'],
   array['living-tan-sofa', 'kitchen-stools']),
  (11, 110, 'agenttest@gmail.com', 'Three bedroom duplex in Dubai Creek Harbour',
   'A double height living room with a gallery above it. Three bedrooms upstairs, and the kitchen and dining room below.',
   'sale', 'apartment', 5200000, 3, 4, 215, 2020, false, 'Dubai Creek Harbour', 'Creek Rise, Dubai Creek Harbour', 'sold', 88,
   array['Double height living room', 'Creek view', 'Balcony'], array['Swimming pool', 'Gym', 'Concierge'],
   array['living-gallery', 'kitchen-island', 'bedroom']),
  (12, 44, 'cbah@gmail.com', 'Three bedroom townhouse in Town Square',
   'A modern townhouse with a carved front gate and planted balconies. Walk to the school, the pool and the park.',
   'rent', 'townhouse', 160000, 3, 3, 195, 2019, false, 'Town Square', 'Zahra, Town Square', 'under-offer', 36,
   array['Private parking', 'Two balconies', 'Storage room'], array['Community pool', 'Parks', 'Gym'],
   array['townhouse-night', 'living-coffee-table', 'kitchen-stools']),
  (13, 20, 'danny@gmail.com', 'Island duplex on Bluewaters',
   'Two floors joined by an open oak staircase, with a wide landing for a desk or books. Five minutes from the beach.',
   'rent', 'apartment', 420000, 3, 4, 210, 2019, true, 'Bluewaters Island', 'Residence 6, Bluewaters Island', 'published', 49,
   array['Oak staircase', 'Sea view', 'Balcony'], array['Beach access', 'Swimming pool', 'Gym', 'Concierge'],
   array['stairs-oak', 'living-beige', 'kitchen-white']),
  (14, 57, 'nazrin@gmail.com', 'Open plan office floor in One Central',
   'A full floor with desks for sixty people and daylight on two sides. The desks can stay if you want them.',
   'rent', 'office', 980000, 0, 4, 620, 2017, true, 'One Central', 'Building 3, One Central', 'published', 22,
   array['Open plan', 'Daylight on two sides', 'Pantry'], array['Conference rooms', 'Covered parking', 'Security'],
   array['office-open', 'office-glass']),
  (15, 32, 'moaina@gmail.com', 'Loft apartment in Dubai Design District',
   'A tall loft with a full wall of shelves and a dining table by the window. Studios and galleries are next door.',
   'sale', 'apartment', 2400000, 1, 2, 96, 2020, true, 'Dubai Design District', 'Building 5, Dubai Design District', 'published', 40,
   array['Loft ceiling', 'Built-in shelves'], array['Gym', 'Covered parking', 'Cafe'],
   array['living-bookshelf', 'kitchen-studio']),
  (16, 9, 'nura@gmail.com', 'Six bedroom golf villa in Jumeirah Golf Estates',
   'A long, low villa with timber screens and glass on both floors. It looks over the course and has its own cinema room.',
   'sale', 'villa', 18500000, 6, 7, 720, 2023, false, 'Jumeirah Golf Estates', 'Flame Tree Ridge, Jumeirah Golf Estates', 'pending-approval', 0,
   array['Golf course view', 'Cinema room', 'Garden', 'Maid room'], array['Golf course', 'Security', 'Covered parking'],
   array['villa-night', 'living-open-kitchen', 'dining-wood', 'bedroom']),
  (17, 26, 'cbah@gmail.com', 'Corner villa with a pool in Arabian Ranches',
   'A single storey villa with a flat white roof and a pool that turns the corner. Easy to live in and easy to look after.',
   'rent', 'villa', 480000, 4, 5, 380, 2015, false, 'Arabian Ranches', 'Saheel, Arabian Ranches', 'published', 55,
   array['Private pool', 'Garden', 'Maid room'], array['Community pool', 'Tennis court', 'Security'],
   array['villa-garden-pool', 'living-beige', 'kitchen-island']),
  (18, 13, 'moaina@gmail.com', 'Three bedroom apartment on Palm Jumeirah',
   'The middle floor of a small white building with a deep balcony on each side. Palm trees in front and the beach behind.',
   'rent', 'apartment', 390000, 3, 4, 190, 2016, true, 'Palm Jumeirah', 'Shoreline, Palm Jumeirah', 'published', 47,
   array['Two balconies', 'Sea view', 'Built-in wardrobes'], array['Beach access', 'Swimming pool', 'Gym'],
   array['block-white', 'living-bright', 'kitchen-white', 'bedroom']),
  (19, 5, 'agenttest@gmail.com', 'Four bedroom townhouse in Al Furjan',
   'Three floors with timber cladding and a glass front. The top floor is one large bedroom with its own balcony.',
   'sale', 'townhouse', 4350000, 4, 4, 265, 2022, false, 'Al Furjan', 'Al Furjan West', 'pending-approval', 0,
   array['Private parking', 'Balcony', 'Storage room'], array['Community pool', 'Parks', 'Gym'],
   array['townhouse-wood', 'living-coffee-table', 'kitchen-island', 'bedroom']),
  (20, 36, 'moaina@gmail.com', 'Family villa in The Springs',
   'A villa with a wide front lawn, close to the lake path. The study on the ground floor can be a fourth bedroom.',
   'sale', 'villa', 6900000, 3, 4, 285, 2018, false, 'The Springs', 'Springs 4', 'published', 64,
   array['Garden', 'Study', 'Private parking'], array['Community pool', 'Lake walk', 'Play area'],
   array['villa-lawn', 'living-bright', 'kitchen-stools', 'dining-wood']),
  (21, 23, 'nura@gmail.com', 'Veranda villa in Jumeirah',
   'A white villa with verandas on two floors, a round pool and a mature garden. Ten minutes from the public beach.',
   'rent', 'villa', 750000, 5, 6, 540, 2012, false, 'Jumeirah', 'Jumeirah 3', 'published', 51,
   array['Private pool', 'Two verandas', 'Garden', 'Maid room'], array['Covered parking', 'Security'],
   array['villa-veranda', 'dining-wood', 'living-beige', 'bedroom']),
  (22, 70, 'danny@gmail.com', 'Two bedroom apartment in JBR',
   'A bright apartment with a wide window and a reading corner. The beach walk is downstairs.',
   'rent', 'apartment', 210000, 2, 3, 128, 2014, true, 'Jumeirah Beach Residence', 'The Walk, Jumeirah Beach Residence', 'rented', 73,
   array['Sea view', 'Balcony', 'Built-in wardrobes'], array['Beach access', 'Swimming pool', 'Gym'],
   array['living-bright', 'kitchen-stools']),
  (23, 95, 'cbah@gmail.com', 'Two bedroom apartment in Arjan',
   'An open kitchen with a breakfast bar, and a living room big enough for the whole family. Next to the gardens.',
   'sale', 'apartment', 1480000, 2, 2, 98, 2021, false, 'Arjan', 'Vincitore Boulevard, Arjan', 'sold', 69,
   array['Breakfast bar', 'Balcony'], array['Swimming pool', 'Gym', 'Parking'],
   array['living-bar', 'bedroom']),
  (24, 2, 'nazrin@gmail.com', 'Three bedroom apartment in Downtown Dubai',
   'A wide living room with a staircase to a private upper level. Grey oak floors and built-in shelves.',
   'sale', 'apartment', 6900000, 3, 4, 188, 2020, true, 'Downtown Dubai', 'Opera District, Downtown Dubai', 'pending-approval', 0,
   array['Two levels', 'Built-in shelves', 'City view'], array['Concierge', 'Swimming pool', 'Gym', 'Valet'],
   array['living-grey', 'kitchen-white', 'living-plants'])
) as l(
  id, days_ago, agent_email, title, description, listing_type, property_type,
  price, bedrooms, bathrooms, size_sqm, year_built, furnished,
  neighborhood, address, status, views, features, amenities, photo_names
)
left join public.user_profiles agent on agent.email = l.agent_email
-- Swaps the photo names for their links, in the same order
cross join lateral (
  select array_agg(p.url order by n.position) as urls
  from unnest(l.photo_names) with ordinality as n(name, position)
  join demo_photos p on p.name = n.name
) as photos;

-- 5b. Clients. example.com is reserved for examples, so nobody gets an email
insert into public.clients (
  id, created_at, assigned_agent_id, full_name, email, phone, nationality,
  budget_min, budget_max, preferred_type, preferred_locations, status, notes
)
select
  c.id, now() - c.days_ago * interval '1 day', agent.user_id,
  c.full_name, c.email, c.phone, c.nationality,
  c.budget_min, c.budget_max, c.preferred_type, c.preferred_locations, c.status, c.notes
from (values
  (1, 12, 'agenttest@gmail.com', 'Sophie Laurent', 'sophie.laurent@example.com', '+971 50 000 0201', 'French',
   30000000, 45000000, 'villa', array['Emirates Hills', 'Palm Jumeirah'], 'active', 'Family of four. Viewings on weekends only.'),
  (2, 9, 'agenttest@gmail.com', 'James Carter', 'james.carter@example.com', '+971 50 000 0202', 'British',
   150000, 200000, 'apartment', array['Dubai Marina', 'City Walk'], 'active', 'Renting. Wants to move before the end of the quarter.'),
  (3, 14, 'agenttest@gmail.com', 'Maria Santos', 'maria.santos@example.com', '+971 50 000 0203', 'Filipino',
   80000, 110000, 'studio', array['Downtown Dubai'], 'active', 'Needs to walk to work.'),
  (4, 25, 'agenttest@gmail.com', 'Thomas Mueller', 'thomas.mueller@example.com', '+971 50 000 0204', 'German',
   12000000, 16000000, 'penthouse', array['DIFC', 'Downtown Dubai'], 'active', 'Prefers high floors. Works from home.'),
  (5, 39, 'agenttest@gmail.com', 'Chen Wei', 'chen.wei@example.com', '+971 50 000 0205', 'Chinese',
   50000000, 65000000, 'villa', array['Palm Jumeirah'], 'active', 'Cash buyer. Made an offer on the white beach villa.'),
  (6, 105, 'agenttest@gmail.com', 'David Okonkwo', 'david.okonkwo@example.com', '+971 50 000 0206', 'Nigerian',
   4500000, 5500000, 'apartment', array['Dubai Creek Harbour'], 'closed-won', 'Bought the Creek Harbour duplex.'),
  (7, 74, 'agenttest@gmail.com', 'Amina Yusuf', 'amina.yusuf@example.com', '+971 50 000 0207', 'Kenyan',
   130000, 160000, 'apartment', array['City Walk'], 'closed-won', 'Rented the City Walk apartment for one year.'),
  (8, 30, 'nazrin@gmail.com', 'Raj Patel', 'raj.patel@example.com', '+971 50 000 0208', 'Indian',
   900000, 1200000, 'apartment', array['Jumeirah Village Circle', 'Arjan'], 'active', 'First investment. Wants a good rental return.'),
  (9, 21, 'nazrin@gmail.com', 'Priya Nair', 'priya.nair@example.com', '+971 50 000 0209', 'Indian',
   200000, 260000, 'office', array['Business Bay'], 'active', 'Team of fifteen people. Needs two meeting rooms.'),
  (10, 17, 'nura@gmail.com', 'Elena Petrova', 'elena.petrova@example.com', '+971 50 000 0210', 'Bulgarian',
   15000000, 20000000, 'villa', array['Dubai Hills Estate', 'Jumeirah'], 'active', 'Wants a garden with shade.'),
  (11, 46, 'danny@gmail.com', 'Omar Khalil', 'omar.khalil@example.com', '+971 50 000 0211', 'Jordanian',
   150000, 180000, 'apartment', array['Dubai Hills Estate'], 'active', 'Made an offer on the Dubai Hills apartment.'),
  (12, 43, 'cbah@gmail.com', 'Hana Suzuki', 'hana.suzuki@example.com', '+971 50 000 0212', 'Japanese',
   140000, 170000, 'townhouse', array['Town Square'], 'active', 'Two children. Needs a school nearby.'),
  (13, 88, 'danny@gmail.com', 'Ivan Horvat', 'ivan.horvat@example.com', '+971 50 000 0213', 'Croatian',
   180000, 220000, 'apartment', array['Jumeirah Beach Residence'], 'closed-lost', 'Chose an apartment with another agency.'),
  (14, 66, 'moaina@gmail.com', 'Lucas Ferreira', 'lucas.ferreira@example.com', '+971 50 000 0214', 'Brazilian',
   5000000, 7000000, 'villa', array['The Springs'], 'inactive', 'Waiting until next year.')
) as c(
  id, days_ago, agent_email, full_name, email, phone, nationality,
  budget_min, budget_max, preferred_type, preferred_locations, status, notes
)
left join public.user_profiles agent on agent.email = c.agent_email;

-- 5c. Viewings. "day" is counted from today and "at" is Dubai time.
-- The agent is always the agent of the listing
insert into public.viewings (
  id, created_at, property_id, client_id, agent_id,
  scheduled_at, duration_minutes, status, notes, feedback
)
select
  v.id, least(now(), slot.starts_at) - interval '3 days',
  v.property_id, v.client_id, p.agent_id,
  slot.starts_at, v.minutes, v.status, v.notes, v.feedback
from (values
  -- Past
  (1, 11, 6, -82, '11:00', 60, 'completed', null, 'Loved the double height living room.'),
  (2, 10, 7, -64, '17:30', 45, 'completed', null, 'Wants to sign this week.'),
  (3, 22, 13, -58, '16:00', 45, 'no-show', 'Called twice, no answer.', null),
  (4, 20, 14, -30, '10:30', 60, 'completed', null, 'Liked the garden. Not ready to decide.'),
  (5, 4, 5, -21, '16:30', 90, 'offer-made', 'Bring the floor plan.', 'Offer sent to the owner.'),
  (6, 12, 12, -16, '18:00', 45, 'offer-made', null, 'Asked for a two year contract.'),
  (7, 9, 11, -12, '12:00', 45, 'offer-made', null, 'Offer at the asking price.'),
  (8, 1, 1, -5, '11:30', 60, 'completed', null, 'Wants to come back with her husband.'),
  (9, 6, 9, -3, '14:00', 30, 'cancelled', 'Client is travelling.', null),
  (10, 5, 4, -2, '17:00', 60, 'completed', null, 'Asked about the service charge.'),
  -- Today and the next days
  (11, 2, 2, 0, '18:30', 45, 'scheduled', 'Meet at the main entrance.', null),
  (12, 3, 3, 1, '10:00', 30, 'scheduled', null, null),
  (13, 1, 1, 1, '16:00', 60, 'scheduled', 'Second visit, with her husband.', null),
  (14, 8, 10, 2, '11:00', 60, 'scheduled', null, null),
  (15, 5, 4, 3, '17:30', 60, 'scheduled', 'Bring the service charge letter.', null),
  (16, 7, 8, 4, '13:00', 45, 'scheduled', null, null),
  (17, 2, 2, 6, '12:30', 45, 'scheduled', 'Wants to measure the bedroom.', null),
  (18, 6, 9, 7, '15:00', 30, 'scheduled', null, null),
  -- Later, so the demo is not empty before the next run
  (19, 4, 1, 10, '16:00', 90, 'scheduled', 'Backup buyer.', null),
  (20, 21, 10, 13, '10:30', 60, 'scheduled', null, null),
  (21, 3, 3, 17, '18:00', 30, 'scheduled', null, null),
  (22, 5, 4, 22, '11:00', 60, 'scheduled', null, null),
  (23, 1, 5, 28, '16:30', 60, 'scheduled', null, null),
  (24, 7, 8, 35, '12:00', 45, 'scheduled', null, null),
  (25, 2, 2, 44, '17:00', 45, 'scheduled', null, null),
  (26, 1, 1, 56, '11:00', 60, 'scheduled', null, null),
  (27, 5, 4, 70, '15:30', 60, 'scheduled', null, null)
) as v(id, property_id, client_id, day, at, minutes, status, notes, feedback)
join public.properties p on p.id = v.property_id
cross join lateral (
  select ((now() at time zone 'Asia/Dubai')::date + v.day + v.at::time)
         at time zone 'Asia/Dubai' as starts_at
) as slot;

-- New rows added in the app continue after the demo ids
select setval('public.properties_id_seq', (select max(id) from public.properties));
select setval('public.clients_id_seq', (select max(id) from public.clients));
select setval('public.viewings_id_seq', (select max(id) from public.viewings));

commit;
