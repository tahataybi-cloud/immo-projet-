-- Optional seed data
-- Password hash corresponds to: Password123!

INSERT INTO users (id, name, email, password, role)
VALUES
  ('11111111-1111-1111-1111-111111111111', 'Demo Agent', 'agent@demo.com', '$2a$10$y/kYZa6EB9M.abjMnQymEuV5o9w8P4Ya/j3P.tc3u4qSxVO6kbGUC', 'agent')
ON CONFLICT (email) DO NOTHING;

INSERT INTO properties (title, description, price, location, size, type, bedrooms, status, images, agent_id, views)
VALUES
  -- 3 APARTMENTS
  ('Modern Apartment Downtown', 'Beautiful 2-bed apartment with balcony in the city center.', 1800000, 'Casablanca', 95, 'apartment', 2, 'available', ARRAY['https://images.unsplash.com/photo-1494526585095-c41746248156?q=80&w=1200&auto=format&fit=crop'], '11111111-1111-1111-1111-111111111111', 120),
  ('Sea View Marina Apartment', 'Bright 3-bedroom apartment with stunning marina views and parking.', 2650000, 'Tanger', 128, 'apartment', 3, 'available', ARRAY['https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?q=80&w=1200&auto=format&fit=crop'], '11111111-1111-1111-1111-111111111111', 97),
  ('City Center Loft Apartment', 'Open-plan loft apartment close to tram and business district.', 2100000, 'Rabat', 88, 'apartment', 1, 'available', ARRAY['https://images.unsplash.com/photo-1484154218962-a197022b5858?q=80&w=1200&auto=format&fit=crop'], '11111111-1111-1111-1111-111111111111', 66),
  
  -- 3 VILLAS
  ('Contemporary Villa with Pool', 'Modern villa with private pool, terrace, and landscaped garden.', 7900000, 'Bouskoura', 360, 'villa', 5, 'available', ARRAY['https://images.unsplash.com/photo-1613977257363-707ba9348227?q=80&w=1200&auto=format&fit=crop'], '11111111-1111-1111-1111-111111111111', 142),
  ('Luxury Palm Villa', 'High-end villa in a gated community with 5 master suites and dual garages.', 9600000, 'Marrakech', 420, 'villa', 5, 'available', ARRAY['https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1200&auto=format&fit=crop'], '11111111-1111-1111-1111-111111111111', 158),
  ('Garden Villa Near Beach', 'Traditional family villa with large garden just minutes from the beach.', 6800000, 'Agadir', 310, 'villa', 4, 'available', ARRAY['https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1200&auto=format&fit=crop'], '11111111-1111-1111-1111-111111111111', 109),

  -- 3 OFFICES
  ('Premium Open Space Office', 'Spacious and bright open-plan office space located in the business park.', 4500000, 'Casablanca', 210, 'office', 0, 'available', ARRAY['https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1200&auto=format&fit=crop'], '11111111-1111-1111-1111-111111111111', 45),
  ('Executive Corporate Office', 'Fully furnished corporate office with 3 meeting rooms and a reception area.', 8200000, 'Rabat', 340, 'office', 0, 'available', ARRAY['https://images.unsplash.com/photo-1497215728101-856f4ea42174?q=80&w=1200&auto=format&fit=crop'], '11111111-1111-1111-1111-111111111111', 88),
  ('Startup Hub Minimalist Office', 'Co-working style minimal office space steps away from the train station.', 3100000, 'Tanger', 150, 'office', 0, 'available', ARRAY['https://images.unsplash.com/photo-1497366754035-f200968a6e72?q=80&w=1200&auto=format&fit=crop'], '11111111-1111-1111-1111-111111111111', 32)
ON CONFLICT DO NOTHING;
