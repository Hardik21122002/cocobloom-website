-- Create hero_slides table
CREATE TABLE IF NOT EXISTS hero_slides (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  subtitle text,
  image_url text NOT NULL,
  cta_text text,
  cta_link text,
  order_index integer DEFAULT 0,
  active boolean DEFAULT true,
  created_at timestamptz DEFAULT now()
);

-- Create testimonials table
CREATE TABLE IF NOT EXISTS testimonials (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  role text,
  content text NOT NULL,
  rating integer DEFAULT 5 CHECK (rating >= 1 AND rating <= 5),
  avatar text,
  active boolean DEFAULT true,
  created_at timestamptz DEFAULT now()
);

-- Create site_settings table
CREATE TABLE IF NOT EXISTS site_settings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  key text UNIQUE NOT NULL,
  value jsonb NOT NULL,
  updated_at timestamptz DEFAULT now()
);

-- Create order_items table if not exists
CREATE TABLE IF NOT EXISTS order_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id uuid REFERENCES orders(id) ON DELETE CASCADE NOT NULL,
  product_id uuid REFERENCES products(id) ON DELETE SET NULL,
  quantity integer NOT NULL,
  price decimal(10,2) NOT NULL,
  created_at timestamptz DEFAULT now()
);

-- Enable RLS
ALTER TABLE hero_slides ENABLE ROW LEVEL SECURITY;
ALTER TABLE testimonials ENABLE ROW LEVEL SECURITY;
ALTER TABLE site_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE order_items ENABLE ROW LEVEL SECURITY;

-- Hero slides policies
DROP POLICY IF EXISTS "Hero slides are viewable by everyone" ON hero_slides;
CREATE POLICY "Hero slides are viewable by everyone" ON hero_slides
  FOR SELECT USING (active = true OR is_admin(auth.uid()));

DROP POLICY IF EXISTS "Admins can manage hero slides" ON hero_slides;
CREATE POLICY "Admins can manage hero slides" ON hero_slides
  FOR ALL USING (is_admin(auth.uid()));

-- Testimonials policies
DROP POLICY IF EXISTS "Testimonials are viewable by everyone" ON testimonials;
CREATE POLICY "Testimonials are viewable by everyone" ON testimonials
  FOR SELECT USING (active = true OR is_admin(auth.uid()));

DROP POLICY IF EXISTS "Admins can manage testimonials" ON testimonials;
CREATE POLICY "Admins can manage testimonials" ON testimonials
  FOR ALL USING (is_admin(auth.uid()));

-- Site settings policies
DROP POLICY IF EXISTS "Site settings are viewable by everyone" ON site_settings;
CREATE POLICY "Site settings are viewable by everyone" ON site_settings
  FOR SELECT USING (true);

DROP POLICY IF EXISTS "Admins can manage site settings" ON site_settings;
CREATE POLICY "Admins can manage site settings" ON site_settings
  FOR ALL USING (is_admin(auth.uid()));

-- Order items policies
DROP POLICY IF EXISTS "Users can view own order items" ON order_items;
CREATE POLICY "Users can view own order items" ON order_items
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM orders o
      WHERE o.id = order_items.order_id
      AND (o.user_id = auth.uid() OR is_admin(auth.uid()))
    )
  );

DROP POLICY IF EXISTS "Users can create order items" ON order_items;
CREATE POLICY "Users can create order items" ON order_items
  FOR INSERT WITH CHECK (
    EXISTS (
      SELECT 1 FROM orders o
      WHERE o.id = order_items.order_id
      AND o.user_id = auth.uid()
    )
  );

-- Create storage buckets
INSERT INTO storage.buckets (id, name, public) VALUES 
  ('app-7oolare8az29_products', 'app-7oolare8az29_products', true),
  ('app-7oolare8az29_hero_slides', 'app-7oolare8az29_hero_slides', true)
ON CONFLICT (id) DO NOTHING;

-- Insert initial site settings
INSERT INTO site_settings (key, value) VALUES
  ('contact_info', '{"phone": "+91 98765 43210", "email": "info@nariyelwala.com", "address": "123 Coconut Grove, Kerala, India"}'::jsonb),
  ('social_media', '{"facebook": "", "instagram": "", "twitter": "", "youtube": ""}'::jsonb),
  ('business_hours', '{"monday_friday": "9:00 AM - 6:00 PM", "saturday": "10:00 AM - 4:00 PM", "sunday": "Closed"}'::jsonb)
ON CONFLICT (key) DO NOTHING;

-- Insert sample hero slides
INSERT INTO hero_slides (title, subtitle, image_url, cta_text, cta_link, order_index, active) VALUES
  ('Pure Organic Coconuts', 'Farm-fresh coconuts delivered to your doorstep', 'https://images.unsplash.com/photo-1589606663923-283bbd309229?w=1920', 'Shop Now', '/products', 1, true),
  ('Premium Coconut Oil', 'Cold-pressed virgin coconut oil for health and beauty', 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=1920', 'Discover More', '/products', 2, true),
  ('Sustainable Farming', 'Supporting local farmers and protecting the environment', 'https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=1920', 'Learn More', '/about', 3, true)
ON CONFLICT DO NOTHING;

-- Insert sample testimonials
INSERT INTO testimonials (name, role, content, rating, avatar, active) VALUES
  ('Sarah Johnson', 'Health Enthusiast', 'The quality of coconuts is exceptional! Fresh, organic, and delivered right to my door. Highly recommend!', 5, 'SJ', true),
  ('Michael Chen', 'Chef', 'As a professional chef, I demand the best ingredients. These coconuts never disappoint - perfect for my recipes!', 5, 'MC', true),
  ('Priya Sharma', 'Wellness Coach', 'I recommend these products to all my clients. Their commitment to organic farming and sustainability is admirable.', 5, 'PS', true)
ON CONFLICT DO NOTHING;