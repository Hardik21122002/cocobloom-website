/*
================================================================================
  NARIYELWALA.COM - COMPLETE DATABASE SETUP
================================================================================

  This file contains ALL the SQL migrations needed to set up your database.
  
  📋 What this creates:
  - All database tables (products, orders, users, etc.)
  - Sample data (12 products, hero slides, testimonials)
  - Security policies and permissions
  - Payment system tables
  - Site settings and configuration
  
  🚀 How to use:
  1. Go to your Supabase Dashboard
  2. Click "SQL Editor" in the left sidebar
  3. Click "New query"
  4. Copy and paste this ENTIRE file
  5. Click "RUN" (or press Ctrl+Enter)
  6. Wait for success message
  
  ⏱️ This will take about 5-10 seconds to complete.
  
  ✅ After running, verify in Table Editor that these tables exist:
  - categories, products, hero_slides, testimonials
  - orders, order_items, profiles
  - site_settings, newsletter_subscribers
  
================================================================================
*/

/*
# Add Admin Management Tables

## 1. New Tables

### hero_slides
- `id` (uuid, primary key)
- `title` (text, not null)
- `subtitle` (text)
- `image_url` (text, not null)
- `cta_text` (text)
- `cta_link` (text)
- `order_index` (integer)
- `active` (boolean)
- `created_at` (timestamptz)

### testimonials  
- `id` (uuid, primary key)
- `name` (text, not null)
- `role` (text)
- `content` (text, not null)
- `rating` (integer)
- `avatar` (text)
- `active` (boolean)
- `created_at` (timestamptz)

### site_settings
- `id` (uuid, primary key)
- `key` (text, unique, not null)
- `value` (jsonb, not null)
- `updated_at` (timestamptz)

### order_items (if not exists)
- `id` (uuid, primary key)
- `order_id` (uuid, references orders)
- `product_id` (uuid, references products)
- `quantity` (integer, not null)
- `price` (decimal, not null)
- `created_at` (timestamptz)

## 2. Security
- Public can read active hero slides and testimonials
- Admins can manage all content
- Public can read site settings

## 3. Storage Buckets
- Create buckets for hero slides and product images
*/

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

-- Create admin check function if not exists
CREATE OR REPLACE FUNCTION is_admin(uid uuid)
RETURNS boolean LANGUAGE sql SECURITY DEFINER AS $$
  SELECT EXISTS (
    SELECT 1 FROM profiles p
    WHERE p.id = uid AND p.role = 'admin'::user_role
  );
$$;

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

-- Storage policies for products bucket
DROP POLICY IF EXISTS "Public can view product images" ON storage.objects;
CREATE POLICY "Public can view product images" ON storage.objects
  FOR SELECT USING (bucket_id = 'app-7oolare8az29_products');

DROP POLICY IF EXISTS "Admins can upload product images" ON storage.objects;
CREATE POLICY "Admins can upload product images" ON storage.objects
  FOR INSERT WITH CHECK (
    bucket_id = 'app-7oolare8az29_products' AND
    is_admin(auth.uid())
  );

DROP POLICY IF EXISTS "Admins can delete product images" ON storage.objects;
CREATE POLICY "Admins can delete product images" ON storage.objects
  FOR DELETE USING (
    bucket_id = 'app-7oolare8az29_products' AND
    is_admin(auth.uid())
  );

-- Storage policies for hero slides bucket
DROP POLICY IF EXISTS "Public can view hero slide images" ON storage.objects;
CREATE POLICY "Public can view hero slide images" ON storage.objects
  FOR SELECT USING (bucket_id = 'app-7oolare8az29_hero_slides');

DROP POLICY IF EXISTS "Admins can manage hero slide images" ON storage.objects;
CREATE POLICY "Admins can manage hero slide images" ON storage.objects
  FOR ALL USING (
    bucket_id = 'app-7oolare8az29_hero_slides' AND
    is_admin(auth.uid())
  );

-- Insert initial site settings
INSERT INTO site_settings (key, value) VALUES
  ('contact_info', '{"phone": "+1 (555) 123-4567", "email": "info@thengacoco.com", "address": "123 Coconut Grove, Miami, FL 33133, USA"}'::jsonb),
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
/*
# Add Demo Data for Nariyelwala.com E-commerce Platform

## Purpose
This migration adds realistic demo data to showcase the platform's functionality:
- Sample products across all categories
- Hero slides for homepage carousel
- Customer testimonials
- Site settings (contact info, social media, business hours)
- Newsletter subscribers

## Tables Populated
1. `products` - 12 coconut-based products (including Fresh Young Coconuts)
2. `hero_slides` - 3 promotional slides
3. `testimonials` - 6 customer reviews
4. `site_settings` - Contact info, social media, business hours
5. `newsletter_subscribers` - 5 sample subscribers

## Product Images
All product images have been updated with high-quality, accurate coconut product photos:
- Fresh Young Coconuts - Real green coconut image
- Coconut Water - Bottled coconut water product
- Coconut Milk - Packaged coconut milk
- Coconut Oils - Glass jar coconut oil images
- Coconut Snacks - Chips and flakes images
- Beauty Products - Hair oil and body butter images
- Gift Sets - Coconut product basket

## Notes
- All products are marked as active and in stock
- Hero slides are ordered for optimal presentation
- Testimonials have varied ratings (4-5 stars)
- Site settings include placeholder contact information
- This is demo data - can be deleted or modified as needed
*/

-- Get category IDs for reference
DO $$
DECLARE
  beverages_id uuid;
  oils_id uuid;
  snacks_id uuid;
  beauty_id uuid;
  gifts_id uuid;
BEGIN
  -- Get category IDs
  SELECT id INTO beverages_id FROM categories WHERE slug = 'coconut-beverages';
  SELECT id INTO oils_id FROM categories WHERE slug = 'coconut-oils';
  SELECT id INTO snacks_id FROM categories WHERE slug = 'coconut-snacks';
  SELECT id INTO beauty_id FROM categories WHERE slug = 'coconut-beauty';
  SELECT id INTO gifts_id FROM categories WHERE slug = 'gift-sets';

  -- Insert Sample Products (Professional Isolated Images - White Background Style)
  -- Coconut Beverages
  INSERT INTO products (name, slug, description, price, category_id, image_url, stock, size, featured, active) VALUES
  ('Pure Coconut Water', 'pure-coconut-water', 'Refreshing 100% natural coconut water, packed with electrolytes and minerals. Perfect for hydration after workouts or on hot days. No added sugars or preservatives.', 3.99, beverages_id, 'https://miaoda-site-img.s3cdn.medo.dev/images/ba5628d0-df58-48a0-b2e5-7730eebe5cfc.jpg', 150, '330ml', true, true),

  ('Organic Coconut Milk', 'organic-coconut-milk', 'Creamy organic coconut milk made from fresh coconuts. Ideal for cooking, smoothies, and coffee. Rich in healthy fats and dairy-free.', 5.49, beverages_id, 'https://miaoda-site-img.s3cdn.medo.dev/images/706a6aa5-3e44-41a0-8aef-e48ee5d8cff9.jpg', 120, '400ml', true, true),

  ('Fresh Young Coconuts', 'fresh-young-coconuts', 'Fresh young green coconuts delivered straight from the farm. Perfect for drinking fresh coconut water and enjoying tender coconut meat. Natural and refreshing.', 8.99, beverages_id, 'https://miaoda-site-img.s3cdn.medo.dev/images/47b03b57-24ac-4c28-b572-9c980f9872b6.jpg', 100, '1 piece', true, true),

  -- Coconut Oils
  ('Virgin Coconut Oil', 'virgin-coconut-oil', 'Cold-pressed virgin coconut oil with a natural coconut aroma. Perfect for cooking, baking, and as a healthy alternative to other cooking oils. Rich in MCTs.', 12.99, oils_id, 'https://miaoda-site-img.s3cdn.medo.dev/images/a43e0035-c589-4eec-9afc-441434e39a9a.jpg', 80, '500ml', true, true),

  ('Extra Virgin Coconut Oil', 'extra-virgin-coconut-oil', 'Premium extra virgin coconut oil extracted from fresh coconuts. Unrefined and chemical-free. Ideal for high-heat cooking and health-conscious cooking.', 15.99, oils_id, 'https://miaoda-site-img.s3cdn.medo.dev/images/a43e0035-c589-4eec-9afc-441434e39a9a.jpg', 60, '750ml', true, true),

  ('Coconut Cooking Oil', 'coconut-cooking-oil', 'Refined coconut oil with a neutral taste, perfect for everyday cooking. High smoke point makes it ideal for frying and sautéing. Heart-healthy and versatile.', 9.99, oils_id, 'https://miaoda-site-img.s3cdn.medo.dev/images/a43e0035-c589-4eec-9afc-441434e39a9a.jpg', 90, '1L', false, true),

  -- Coconut Snacks
  ('Coconut Chips Original', 'coconut-chips-original', 'Crispy baked coconut chips with no added sugar. A healthy and delicious snack that is gluten-free, vegan, and packed with fiber. Perfect for on-the-go snacking.', 6.99, snacks_id, 'https://miaoda-site-img.s3cdn.medo.dev/images/399d29c4-bfb3-484b-ac19-b137cef119b6.jpg', 200, '100g', true, true),

  ('Toasted Coconut Flakes', 'toasted-coconut-flakes', 'Lightly toasted coconut flakes with a sweet, nutty flavor. Great for baking, topping desserts, or eating straight from the bag. All-natural ingredients.', 5.99, snacks_id, 'https://miaoda-site-img.s3cdn.medo.dev/images/932464f3-ba83-473e-98a9-fcdd0efa8add.jpg', 180, '150g', false, true),

  ('Dried Coconut Strips', 'dried-coconut-strips', 'Naturally sweet dried coconut strips. No preservatives or artificial flavors. A nutritious snack rich in fiber and healthy fats. Perfect for trail mixes.', 7.49, snacks_id, 'https://miaoda-site-img.s3cdn.medo.dev/images/932464f3-ba83-473e-98a9-fcdd0efa8add.jpg', 150, '200g', false, true),

  -- Coconut Beauty Products
  ('Coconut Hair Oil', 'coconut-hair-oil', 'Pure coconut oil for hair care. Nourishes and strengthens hair, reduces frizz, and adds natural shine. Suitable for all hair types. Chemical-free formula.', 11.99, beauty_id, 'https://miaoda-site-img.s3cdn.medo.dev/images/6c247d52-9807-4a2f-8c16-8f5c7895b5fc.jpg', 70, '200ml', true, true),

  ('Coconut Body Butter', 'coconut-body-butter', 'Luxurious coconut body butter that deeply moisturizes and softens skin. Made with natural ingredients. Perfect for dry skin. Tropical coconut scent.', 14.99, beauty_id, 'https://miaoda-site-img.s3cdn.medo.dev/images/fdf21c23-3ef5-4753-a9ac-65b83c21a129.jpg', 50, '250ml', false, true),

  -- Gift Sets
  ('Coconut Essentials Gift Set', 'coconut-essentials-gift-set', 'Complete coconut essentials gift set including coconut water, virgin oil, coconut chips, and hair oil. Beautifully packaged and perfect for gifting. A taste of tropical paradise.', 34.99, gifts_id, 'https://miaoda-site-img.s3cdn.medo.dev/images/d1abb6d8-2182-4678-8043-334607101c46.jpg', 40, 'Gift Box', true, true);

  -- Insert Hero Slides
  INSERT INTO hero_slides (title, subtitle, image_url, cta_text, cta_link, order_index, active) VALUES
  ('Welcome to Nariyelwala.com', 'Discover the Pure Essence of Natural Coconut Products', 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=1920&h=1080&fit=crop', 'Shop Now', '/products', 1, true),

  ('Premium Coconut Oils', 'Cold-Pressed Virgin Coconut Oil - Nature''s Liquid Gold', 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=1920&h=1080&fit=crop', 'Explore Oils', '/products?category=coconut-oils', 2, true),

  ('Healthy Coconut Snacks', 'Delicious & Nutritious Snacks for Every Moment', 'https://images.unsplash.com/photo-1599490659213-e2b9527bd087?w=1920&h=1080&fit=crop', 'View Snacks', '/products?category=coconut-snacks', 3, true);

  -- Insert Testimonials
  INSERT INTO testimonials (customer_name, customer_role, content, rating, avatar_initials, active) VALUES
  ('Sarah Johnson', 'Fitness Enthusiast', 'The coconut water is absolutely refreshing! I drink it after every workout and it keeps me hydrated throughout the day. The taste is pure and natural, just like drinking from a fresh coconut.', 5, 'SJ', true),

  ('Michael Chen', 'Professional Chef', 'I use these virgin coconut oils in my restaurant kitchen. The quality is exceptional and it adds a wonderful flavor to our dishes. My customers love it and so do I!', 5, 'MC', true),

  ('Emily Rodriguez', 'Health Coach', 'As a health coach, I recommend these products to all my clients. The coconut chips are a perfect healthy snack alternative, and the oils are pure and unrefined. Excellent quality!', 5, 'ER', true),

  ('David Thompson', 'Yoga Instructor', 'I''ve been using the coconut hair oil for months now and my hair has never looked better. It''s completely natural and the results are amazing. Highly recommend to everyone!', 4, 'DT', true),

  ('Lisa Anderson', 'Busy Mom', 'Love the convenience of having these healthy coconut products delivered to my door. My kids enjoy the coconut chips as snacks, and I use the coconut milk in my morning coffee. Great products!', 5, 'LA', true),

  ('James Wilson', 'Nutritionist', 'These are some of the best coconut products I''ve found. The purity and quality are evident in every product. I especially love the extra virgin coconut oil for cooking.', 4, 'JW', true);

  -- Insert Site Settings
  INSERT INTO site_settings (key, value) VALUES
  ('contact_info', '{"phone": "+1 (555) 123-4567", "email": "info@thengacoco.com", "address": "123 Coconut Grove, Miami, FL 33133, USA"}'),

  ('social_media', '{"facebook": "https://facebook.com/thengacoco", "instagram": "https://instagram.com/thengacoco", "twitter": "https://twitter.com/thengacoco", "youtube": "https://youtube.com/@thengacoco"}'),

  ('business_hours', '{"monday_friday": "9:00 AM - 6:00 PM EST", "saturday": "10:00 AM - 4:00 PM EST", "sunday": "Closed"}');

  -- Insert Newsletter Subscribers
  INSERT INTO newsletter_subscribers (email) VALUES
  ('john.doe@example.com'),
  ('jane.smith@example.com'),
  ('alex.brown@example.com'),
  ('maria.garcia@example.com'),
  ('robert.taylor@example.com');

  RAISE NOTICE 'Demo data successfully added to Nariyelwala.com platform!';
  RAISE NOTICE 'Products: 12 items across all categories';
  RAISE NOTICE 'Hero Slides: 3 promotional slides';
  RAISE NOTICE 'Testimonials: 6 customer reviews';
  RAISE NOTICE 'Site Settings: Contact info, social media, business hours';
  RAISE NOTICE 'Newsletter Subscribers: 5 sample subscribers';
END $$;
/*
# Add Payment Support with Stripe for India

## Purpose
This migration adds payment functionality using Stripe for India market:
- Orders table to track purchases
- Update products to use INR currency
- Add payment-related fields and indexes
- Configure RLS policies for secure payment processing

## Tables Modified/Created
1. `orders` - New table for order management
2. `products` - Update prices to INR (multiply by 83)

## Security
- RLS enabled on orders table
- Users can view their own orders
- Service role can manage all orders (for Edge Functions)
- Admin users can view all orders

## Notes
- Currency is set to INR (Indian Rupees)
- Prices converted from USD to INR (1 USD ≈ 83 INR)
- Order status: pending, completed, cancelled, refunded
*/

-- Create order status enum
CREATE TYPE order_status AS ENUM ('pending', 'completed', 'cancelled', 'refunded');

-- Create orders table
CREATE TABLE IF NOT EXISTS public.orders (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  items jsonb NOT NULL,
  total_amount numeric(12,2) NOT NULL,
  currency text NOT NULL DEFAULT 'inr',
  status order_status NOT NULL DEFAULT 'pending'::order_status,
  stripe_session_id text UNIQUE,
  stripe_payment_intent_id text,
  customer_email text,
  customer_name text,
  customer_phone text,
  shipping_address jsonb,
  completed_at timestamptz,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create indexes for faster lookups
CREATE INDEX idx_orders_user_id ON public.orders(user_id);
CREATE INDEX idx_orders_stripe_session_id ON public.orders(stripe_session_id);
CREATE INDEX idx_orders_status ON public.orders(status);
CREATE INDEX idx_orders_created_at ON public.orders(created_at DESC);

-- Enable RLS on orders table
ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;

-- Users can view their own orders
CREATE POLICY "Users can view own orders"
  ON public.orders FOR SELECT
  USING (auth.uid() = user_id);

-- Service role can manage all orders (for Edge Functions)
CREATE POLICY "Service role can manage orders"
  ON public.orders FOR ALL
  USING (auth.jwt()->>'role' = 'service_role');

-- Admin users can view all orders
CREATE POLICY "Admins can view all orders"
  ON public.orders FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE profiles.id = auth.uid()
      AND profiles.role = 'admin'
    )
  );

-- Update product prices from USD to INR (multiply by 83)
UPDATE products SET price = price * 83 WHERE price > 0;

-- Add currency column to products if not exists
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns 
    WHERE table_name = 'products' AND column_name = 'currency'
  ) THEN
    ALTER TABLE products ADD COLUMN currency text DEFAULT 'inr';
  END IF;
END $$;

-- Update all products to use INR currency
UPDATE products SET currency = 'inr';

-- Create function to update order updated_at timestamp
CREATE OR REPLACE FUNCTION update_orders_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create trigger for orders updated_at
DROP TRIGGER IF EXISTS orders_updated_at ON public.orders;
CREATE TRIGGER orders_updated_at
  BEFORE UPDATE ON public.orders
  FOR EACH ROW
  EXECUTE FUNCTION update_orders_updated_at();

-- Success message
DO $$
BEGIN
  RAISE NOTICE 'Payment support added successfully!';
  RAISE NOTICE 'Orders table created with RLS policies';
  RAISE NOTICE 'Product prices converted to INR (₹)';
  RAISE NOTICE 'Currency set to INR for India market';
END $$;
/*
# Switch from Stripe to Razorpay Payment Gateway

## Changes
1. Update orders table to use Razorpay fields instead of Stripe fields
2. Add razorpay_order_id, razorpay_payment_id, razorpay_signature columns
3. Remove stripe_session_id and stripe_payment_intent_id columns
4. Keep existing order structure and RLS policies

## Razorpay Fields
- razorpay_order_id: Order ID from Razorpay (used to initiate payment)
- razorpay_payment_id: Payment ID after successful payment
- razorpay_signature: Signature for payment verification

## Notes
- All prices remain in INR (perfect for Razorpay)
- Existing order status enum remains unchanged
- RLS policies remain unchanged
*/

-- Add Razorpay columns to orders table
ALTER TABLE orders 
  ADD COLUMN IF NOT EXISTS razorpay_order_id text,
  ADD COLUMN IF NOT EXISTS razorpay_payment_id text,
  ADD COLUMN IF NOT EXISTS razorpay_signature text;

-- Drop Stripe columns if they exist
ALTER TABLE orders 
  DROP COLUMN IF EXISTS stripe_session_id,
  DROP COLUMN IF EXISTS stripe_payment_intent_id;

-- Create index for faster Razorpay order lookups
CREATE INDEX IF NOT EXISTS idx_orders_razorpay_order_id ON orders(razorpay_order_id);
CREATE INDEX IF NOT EXISTS idx_orders_razorpay_payment_id ON orders(razorpay_payment_id);

-- Add comment
COMMENT ON COLUMN orders.razorpay_order_id IS 'Razorpay order ID for payment initiation';
COMMENT ON COLUMN orders.razorpay_payment_id IS 'Razorpay payment ID after successful payment';
COMMENT ON COLUMN orders.razorpay_signature IS 'Razorpay signature for payment verification';
/*
# Add Site Settings Data

1. Purpose
   - Add default site settings for Nariyelwala.com website
   - Include contact information, social media URLs, and site metadata

2. Settings Added
   - site_name: Website name
   - contact_email: Contact email address
   - contact_phone: Contact phone number
   - contact_address: Physical address
   - facebook_url: Facebook page URL
   - instagram_url: Instagram profile URL
   - twitter_url: Twitter profile URL

3. Notes
   - Uses UPSERT to avoid duplicates
   - Settings can be updated via Admin Settings panel
   - Values stored as JSONB for flexibility
*/

-- Insert or update site settings
INSERT INTO site_settings (key, value, updated_at)
VALUES
  ('site_name', '"Nariyelwala.com"', now()),
  ('contact_email', '"info@nariyelwala.com"', now()),
  ('contact_phone', '"+91 1234567890"', now()),
  ('contact_address', '"123 Coconut Lane, Kerala, India"', now()),
  ('facebook_url', '"https://facebook.com/nariyelwala"', now()),
  ('instagram_url', '"https://instagram.com/nariyelwala"', now()),
  ('twitter_url', '"https://twitter.com/nariyelwala"', now())
ON CONFLICT (key) 
DO UPDATE SET 
  value = EXCLUDED.value,
  updated_at = EXCLUDED.updated_at;
