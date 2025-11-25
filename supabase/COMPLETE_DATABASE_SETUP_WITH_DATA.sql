/*
================================================================================
  NARIYELWALA.COM - COMPLETE DATABASE SETUP WITH ALL DATA
================================================================================

  This file contains EVERYTHING you need to set up your database:
  
  📋 What this creates:
  - All database tables (products, orders, users, farms, blogs, etc.)
  - 12 Sample Products (coconut water, oils, snacks, beauty, gifts)
  - 5 Farms (with detailed information and images)
  - 5 Blog Posts (published articles with rich content)
  - 3 Hero Slides (homepage carousel)
  - 6 Testimonials (customer reviews)
  - Site Settings (name, contact, social media)
  - Security policies and permissions
  - Payment system tables
  
  🚀 How to use:
  1. Go to your Supabase Dashboard
  2. Click "SQL Editor" in the left sidebar
  3. Click "New query"
  4. Copy and paste this ENTIRE file
  5. Click "RUN" (or press Ctrl+Enter)
  6. Wait for success message (may take 10-15 seconds)
  
  ✅ After running, verify in Table Editor that these tables exist:
  - categories, products, hero_slides, testimonials
  - orders, order_items, profiles
  - site_settings, newsletter_subscribers
  - farms, blogs
  
  🎁 What you'll have:
  - A fully functional e-commerce website
  - Sample products ready to display
  - Blog content for SEO
  - Farm information for transparency
  - Everything needed to start selling!
  
  ⚠️ FIXED: SQL syntax error with UPDATE LIMIT statements
  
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
/*
# Create Farms Table and Related Functions

1. Purpose
   - Enable farm-to-consumer direct sales
   - Allow admin to manage farm listings
   - Link products to specific farms
   - Track farm information and images

2. Tables Created
   - farms: Store farm information with images and contact details

3. Columns
   - id: UUID primary key
   - name: Farm name
   - slug: URL-friendly identifier
   - description: Farm description
   - image_url: Main farm image
   - location: Farm location/address
   - contact_email: Farm contact email
   - contact_phone: Farm contact phone
   - is_certified_organic: Boolean for organic certification
   - min_order_kg: Minimum order quantity in kg
   - active: Whether farm is active/visible
   - created_at: Timestamp

4. Security
   - Public read access (no RLS needed for public farms)
   - Admin-only write access through application logic

5. Notes
   - Products will link to farms via farm_id foreign key
   - Farms can have multiple products
*/

-- Create farms table
CREATE TABLE IF NOT EXISTS farms (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  slug text UNIQUE NOT NULL,
  description text,
  image_url text,
  location text,
  contact_email text,
  contact_phone text,
  is_certified_organic boolean DEFAULT true,
  min_order_kg integer DEFAULT 10,
  active boolean DEFAULT true,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Add farm_id to products table if not exists
DO $$ 
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns 
    WHERE table_name = 'products' AND column_name = 'farm_id'
  ) THEN
    ALTER TABLE products ADD COLUMN farm_id uuid REFERENCES farms(id) ON DELETE SET NULL;
  END IF;
END $$;

-- Create index for faster queries
CREATE INDEX IF NOT EXISTS idx_farms_slug ON farms(slug);
CREATE INDEX IF NOT EXISTS idx_farms_active ON farms(active);
CREATE INDEX IF NOT EXISTS idx_products_farm_id ON products(farm_id);

-- Insert sample farms
INSERT INTO farms (name, slug, description, image_url, location, contact_email, contact_phone, is_certified_organic, min_order_kg, active)
VALUES
  (
    'Green Valley Coconut Farm',
    'green-valley-farm',
    'A family-owned organic coconut farm nestled in the lush valleys of Kerala. We have been growing premium coconuts for over 30 years using traditional sustainable farming methods.',
    'https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=800',
    'Thrissur District, Kerala, India',
    'contact@greenvalleyfarm.com',
    '+91 9876543210',
    true,
    10,
    true
  ),
  (
    'Coastal Breeze Plantation',
    'coastal-breeze-plantation',
    'Located along the pristine coastline, our plantation benefits from the perfect tropical climate. We specialize in tender coconuts and virgin coconut oil production.',
    'https://images.unsplash.com/photo-1560493676-04071c5f467b?w=800',
    'Alappuzha, Kerala, India',
    'info@coastalbreeze.com',
    '+91 9876543211',
    true,
    15,
    true
  ),
  (
    'Sunrise Organic Farms',
    'sunrise-organic-farms',
    'Certified organic farm committed to sustainable agriculture. We grow coconuts without any chemical fertilizers or pesticides, ensuring the purest products for our customers.',
    'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800',
    'Coimbatore, Tamil Nadu, India',
    'hello@sunrisefarms.com',
    '+91 9876543212',
    true,
    20,
    true
  ),
  (
    'Heritage Coconut Estate',
    'heritage-coconut-estate',
    'A heritage estate with over 100 years of coconut farming tradition. We combine time-tested methods with modern organic practices to deliver exceptional quality.',
    'https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?w=800',
    'Pollachi, Tamil Nadu, India',
    'contact@heritagecoconut.com',
    '+91 9876543213',
    true,
    10,
    true
  );

-- Update some products to link to farms
UPDATE products 
SET farm_id = (SELECT id FROM farms WHERE slug = 'green-valley-farm' LIMIT 1)
WHERE id IN (
  SELECT id FROM products 
  WHERE category_id = (SELECT id FROM categories WHERE slug = 'coconut-oil' LIMIT 1)
  LIMIT 2
);

UPDATE products 
SET farm_id = (SELECT id FROM farms WHERE slug = 'coastal-breeze-plantation' LIMIT 1)
WHERE id IN (
  SELECT id FROM products 
  WHERE category_id = (SELECT id FROM categories WHERE slug = 'coconut-water' LIMIT 1)
  LIMIT 2
);

UPDATE products 
SET farm_id = (SELECT id FROM farms WHERE slug = 'sunrise-organic-farms' LIMIT 1)
WHERE id IN (
  SELECT id FROM products 
  WHERE category_id = (SELECT id FROM categories WHERE slug = 'coconut-snacks' LIMIT 1)
  LIMIT 2
);
/*
# Create Blogs Table

## Overview
This migration creates a comprehensive blog system for CocoBloom, allowing administrators to create, manage, and publish blog posts with rich content and images.

## Tables Created

### 1. blogs
Main table for storing blog posts with the following columns:
- `id` (uuid, primary key): Unique identifier for each blog post
- `title` (text, not null): Blog post title
- `slug` (text, unique, not null): URL-friendly version of the title
- `excerpt` (text): Short summary/preview of the blog post
- `content` (text, not null): Full blog post content (supports markdown/HTML)
- `featured_image` (text): URL of the main blog post image
- `author_id` (uuid, references profiles.id): Author of the blog post
- `status` (text, default 'draft'): Publication status (draft, published, archived)
- `published_at` (timestamptz): When the post was published
- `views` (integer, default 0): Number of views
- `tags` (text[]): Array of tags for categorization
- `meta_title` (text): SEO meta title
- `meta_description` (text): SEO meta description
- `created_at` (timestamptz, default now()): Creation timestamp
- `updated_at` (timestamptz, default now()): Last update timestamp

## Security
- Public read access for published blogs
- Only admins can create, update, and delete blogs
- Authors can update their own draft blogs

## Indexes
- Index on slug for fast lookups
- Index on status for filtering
- Index on published_at for sorting
- Index on author_id for author queries
*/

-- Create blogs table
CREATE TABLE IF NOT EXISTS blogs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  slug text UNIQUE NOT NULL,
  excerpt text,
  content text NOT NULL,
  featured_image text,
  author_id uuid REFERENCES profiles(id) ON DELETE SET NULL,
  status text DEFAULT 'draft' CHECK (status IN ('draft', 'published', 'archived')),
  published_at timestamptz,
  views integer DEFAULT 0,
  tags text[],
  meta_title text,
  meta_description text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create indexes
CREATE INDEX idx_blogs_slug ON blogs(slug);
CREATE INDEX idx_blogs_status ON blogs(status);
CREATE INDEX idx_blogs_published_at ON blogs(published_at DESC);
CREATE INDEX idx_blogs_author_id ON blogs(author_id);

-- Enable RLS
ALTER TABLE blogs ENABLE ROW LEVEL SECURITY;

-- Public can read published blogs
CREATE POLICY "Anyone can view published blogs" ON blogs
  FOR SELECT USING (status = 'published');

-- Admins have full access
CREATE POLICY "Admins have full access to blogs" ON blogs
  FOR ALL TO authenticated USING (is_admin(auth.uid()));

-- Authors can update their own drafts
CREATE POLICY "Authors can update own drafts" ON blogs
  FOR UPDATE TO authenticated 
  USING (author_id = auth.uid() AND status = 'draft')
  WITH CHECK (author_id = auth.uid() AND status = 'draft');

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_blogs_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Trigger to automatically update updated_at
CREATE TRIGGER blogs_updated_at
  BEFORE UPDATE ON blogs
  FOR EACH ROW
  EXECUTE FUNCTION update_blogs_updated_at();

-- Function to increment blog views
CREATE OR REPLACE FUNCTION increment_blog_views(blog_id uuid)
RETURNS void AS $$
BEGIN
  UPDATE blogs SET views = views + 1 WHERE id = blog_id;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;
/*
# Create Storage Bucket for Blog Images

## Overview
Creates a storage bucket for blog featured images and content images.

## Bucket Configuration
- Bucket name: app-7oolare8az29_blogs
- Public access: Yes (for displaying images)
- File size limit: 1MB
- Allowed MIME types: image/jpeg, image/png, image/webp, image/gif

## Security
- Anyone can view images (public bucket)
- Only authenticated admins can upload/update/delete images
*/

-- Create storage bucket for blog images
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'app-7oolare8az29_blogs',
  'app-7oolare8az29_blogs',
  true,
  1048576,
  ARRAY['image/jpeg', 'image/png', 'image/webp', 'image/gif']
)
ON CONFLICT (id) DO NOTHING;

-- Allow public to view images
CREATE POLICY "Public can view blog images" ON storage.objects
  FOR SELECT USING (bucket_id = 'app-7oolare8az29_blogs');

-- Only admins can upload images
CREATE POLICY "Admins can upload blog images" ON storage.objects
  FOR INSERT TO authenticated
  WITH CHECK (
    bucket_id = 'app-7oolare8az29_blogs' AND
    is_admin(auth.uid())
  );

-- Only admins can update images
CREATE POLICY "Admins can update blog images" ON storage.objects
  FOR UPDATE TO authenticated
  USING (
    bucket_id = 'app-7oolare8az29_blogs' AND
    is_admin(auth.uid())
  );

-- Only admins can delete images
CREATE POLICY "Admins can delete blog images" ON storage.objects
  FOR DELETE TO authenticated
  USING (
    bucket_id = 'app-7oolare8az29_blogs' AND
    is_admin(auth.uid())
  );
/*
================================================================================
  ADD SAMPLE DATA - Farms and Blogs
================================================================================

  This migration adds comprehensive sample data for:
  - 5 Farms (coconut farms with detailed information)
  - 5 Blog Posts (published articles about coconuts)
  
  This data will make your website look complete and professional!
  
================================================================================
*/

-- ============================================================================
-- PART 1: ADD 5 FARMS
-- ============================================================================

-- First, check if farms table exists and add 5 farms
INSERT INTO farms (name, slug, description, image_url, location, contact_email, contact_phone, is_certified_organic, min_order_kg, active)
VALUES
  -- Farm 1: Green Valley Coconut Farm
  (
    'Green Valley Coconut Farm',
    'green-valley-farm',
    'A family-owned organic coconut farm nestled in the lush valleys of Kerala. We have been growing premium coconuts for over 30 years using traditional sustainable farming methods. Our farm spans 50 acres of pristine land where we cultivate the finest coconut varieties. We are committed to organic farming practices and have been certified organic since 2010.',
    'https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=1200&h=800&fit=crop',
    'Thrissur District, Kerala, India',
    'contact@greenvalleyfarm.com',
    '+91 9876543210',
    true,
    10,
    true
  ),
  
  -- Farm 2: Coastal Breeze Plantation
  (
    'Coastal Breeze Plantation',
    'coastal-breeze-plantation',
    'Located along the pristine coastline of Kerala, our plantation benefits from the perfect tropical climate and sea breeze. We specialize in tender coconuts and virgin coconut oil production. Our 75-acre plantation is home to over 5,000 coconut trees. The coastal location provides ideal growing conditions, resulting in coconuts with exceptional taste and nutritional value.',
    'https://images.unsplash.com/photo-1560493676-04071c5f467b?w=1200&h=800&fit=crop',
    'Alappuzha, Kerala, India',
    'info@coastalbreeze.com',
    '+91 9876543211',
    true,
    15,
    true
  ),
  
  -- Farm 3: Sunrise Organic Farms
  (
    'Sunrise Organic Farms',
    'sunrise-organic-farms',
    'Certified organic farm committed to sustainable agriculture and environmental conservation. We grow coconuts without any chemical fertilizers or pesticides, ensuring the purest products for our customers. Our farm uses natural composting, rainwater harvesting, and integrated pest management. We believe in giving back to nature while producing the highest quality coconuts.',
    'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1200&h=800&fit=crop',
    'Coimbatore, Tamil Nadu, India',
    'hello@sunrisefarms.com',
    '+91 9876543212',
    true,
    20,
    true
  ),
  
  -- Farm 4: Heritage Coconut Estate
  (
    'Heritage Coconut Estate',
    'heritage-coconut-estate',
    'A heritage estate with over 100 years of coconut farming tradition passed down through four generations. We combine time-tested traditional methods with modern organic practices to deliver exceptional quality. Our estate features ancient coconut groves alongside new plantations, creating a perfect blend of heritage and innovation. We take pride in maintaining the legacy while embracing sustainable farming.',
    'https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?w=1200&h=800&fit=crop',
    'Pollachi, Tamil Nadu, India',
    'contact@heritagecoconut.com',
    '+91 9876543213',
    true,
    10,
    true
  ),
  
  -- Farm 5: Paradise Coconut Gardens
  (
    'Paradise Coconut Gardens',
    'paradise-coconut-gardens',
    'A modern organic coconut farm utilizing cutting-edge sustainable farming techniques. Our 100-acre garden is a model of eco-friendly agriculture, featuring drip irrigation, solar power, and organic waste recycling. We grow multiple coconut varieties and process them into premium products right on our farm. Visit us to experience farm-to-table freshness and learn about sustainable coconut farming.',
    'https://images.unsplash.com/photo-1501594907352-04cda38ebc29?w=1200&h=800&fit=crop',
    'Kanyakumari, Tamil Nadu, India',
    'info@paradisegardens.com',
    '+91 9876543214',
    true,
    12,
    true
  )
ON CONFLICT (slug) DO NOTHING;

-- Link products to farms (if products exist)
DO $$
DECLARE
  farm1_id uuid;
  farm2_id uuid;
  farm3_id uuid;
  farm4_id uuid;
  farm5_id uuid;
BEGIN
  -- Get farm IDs
  SELECT id INTO farm1_id FROM farms WHERE slug = 'green-valley-farm' LIMIT 1;
  SELECT id INTO farm2_id FROM farms WHERE slug = 'coastal-breeze-plantation' LIMIT 1;
  SELECT id INTO farm3_id FROM farms WHERE slug = 'sunrise-organic-farms' LIMIT 1;
  SELECT id INTO farm4_id FROM farms WHERE slug = 'heritage-coconut-estate' LIMIT 1;
  SELECT id INTO farm5_id FROM farms WHERE slug = 'paradise-coconut-gardens' LIMIT 1;
  
  -- Link products to farms (distribute products across farms)
  UPDATE products SET farm_id = farm1_id WHERE slug LIKE '%virgin-coconut-oil%' OR slug LIKE '%coconut-water-pure%';
  UPDATE products SET farm_id = farm2_id WHERE slug LIKE '%tender-coconut%' OR slug LIKE '%coconut-chips%';
  UPDATE products SET farm_id = farm3_id WHERE slug LIKE '%organic%' OR slug LIKE '%coconut-milk%';
  UPDATE products SET farm_id = farm4_id WHERE slug LIKE '%premium%' OR slug LIKE '%hair-oil%';
  UPDATE products SET farm_id = farm5_id WHERE slug LIKE '%gift%' OR slug LIKE '%beauty%';
END $$;

-- ============================================================================
-- PART 2: ADD 5 BLOG POSTS
-- ============================================================================

-- Insert 5 comprehensive blog posts
INSERT INTO blogs (
  title, 
  slug, 
  excerpt, 
  content, 
  featured_image, 
  status, 
  published_at, 
  views, 
  tags,
  meta_title,
  meta_description
)
VALUES
  -- Blog 1: Health Benefits
  (
    '10 Amazing Health Benefits of Coconut Oil',
    '10-amazing-health-benefits-coconut-oil',
    'Discover the incredible health benefits of coconut oil, from boosting heart health to improving skin and hair. Learn why this superfood deserves a place in your daily routine.',
    E'# 10 Amazing Health Benefits of Coconut Oil\n\nCoconut oil has been used for centuries in tropical regions, and modern science is now confirming what traditional cultures have known all along – this versatile oil is a true superfood.\n\n## 1. Boosts Heart Health\n\nContrary to old beliefs, coconut oil can actually support heart health. The medium-chain triglycerides (MCTs) in coconut oil may help increase HDL (good) cholesterol levels.\n\n## 2. Supports Weight Management\n\nThe MCTs in coconut oil are metabolized differently than other fats, potentially boosting metabolism and helping with weight management when used as part of a balanced diet.\n\n## 3. Improves Brain Function\n\nMCTs provide an alternative energy source for the brain, which may support cognitive function and mental clarity.\n\n## 4. Natural Antimicrobial Properties\n\nLauric acid, which makes up about 50% of coconut oil, has powerful antimicrobial properties that can help fight harmful bacteria, viruses, and fungi.\n\n## 5. Enhances Skin Health\n\nCoconut oil is an excellent natural moisturizer that can improve skin hydration and reduce symptoms of dry skin and eczema.\n\n## 6. Promotes Hair Health\n\nUsing coconut oil on hair can reduce protein loss, strengthen hair, and add shine. It penetrates the hair shaft better than many other oils.\n\n## 7. Supports Dental Health\n\nOil pulling with coconut oil may help reduce harmful bacteria in the mouth, improve dental health, and freshen breath.\n\n## 8. May Help Control Blood Sugar\n\nSome studies suggest that coconut oil may help improve insulin sensitivity and blood sugar control.\n\n## 9. Anti-Inflammatory Properties\n\nThe antioxidants in coconut oil have anti-inflammatory effects that may help reduce inflammation in the body.\n\n## 10. Boosts Immune System\n\nThe antimicrobial lipids, lauric acid, capric acid, and caprylic acid in coconut oil have antifungal, antibacterial, and antiviral properties that support immune function.\n\n## How to Use Coconut Oil\n\n- **Cooking**: Use it for sautéing, baking, or as a butter substitute\n- **Skincare**: Apply directly to skin as a moisturizer\n- **Hair care**: Use as a deep conditioning treatment\n- **Oil pulling**: Swish 1 tablespoon in your mouth for 10-20 minutes\n\n## Choosing Quality Coconut Oil\n\nFor maximum benefits, choose organic, virgin (or extra-virgin) coconut oil that is cold-pressed and unrefined. This ensures you get all the beneficial compounds without harmful additives.\n\n## Conclusion\n\nCoconut oil is a versatile superfood with numerous health benefits. Whether you use it in cooking, for beauty, or for health purposes, incorporating quality coconut oil into your daily routine can support your overall wellness.\n\n*Always consult with a healthcare professional before making significant changes to your diet or health routine.*',
    'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=1200&h=800&fit=crop',
    'published',
    now() - interval '7 days',
    245,
    ARRAY['health', 'coconut oil', 'wellness', 'nutrition', 'superfood'],
    '10 Amazing Health Benefits of Coconut Oil | Nariyelwala.com',
    'Discover the incredible health benefits of coconut oil, from boosting heart health to improving skin and hair. Learn why this superfood deserves a place in your daily routine.'
  ),
  
  -- Blog 2: Coconut Water Benefits
  (
    'Why Coconut Water is Nature''s Best Sports Drink',
    'coconut-water-natures-best-sports-drink',
    'Learn why coconut water is the perfect natural alternative to commercial sports drinks. Packed with electrolytes and nutrients, it''s nature''s way of keeping you hydrated.',
    E'# Why Coconut Water is Nature''s Best Sports Drink\n\nMove over, commercial sports drinks! Coconut water is nature''s original electrolyte-rich beverage, and it''s been hydrating people in tropical regions for thousands of years.\n\n## What Makes Coconut Water Special?\n\nCoconut water is the clear liquid found inside young, green coconuts. It''s naturally sterile, low in calories, and packed with essential nutrients.\n\n### Nutritional Profile\n\nOne cup (240ml) of coconut water contains:\n- **Calories**: 46\n- **Carbohydrates**: 9g\n- **Fiber**: 3g\n- **Protein**: 2g\n- **Potassium**: 600mg (17% DV)\n- **Magnesium**: 60mg (15% DV)\n- **Calcium**: 58mg (6% DV)\n- **Sodium**: 252mg (11% DV)\n\n## Benefits for Athletes\n\n### 1. Natural Electrolyte Balance\n\nCoconut water contains five essential electrolytes:\n- Potassium\n- Sodium\n- Magnesium\n- Calcium\n- Phosphorus\n\nThese minerals are crucial for muscle function, nerve signaling, and hydration.\n\n### 2. Superior Hydration\n\nStudies show that coconut water can be as effective as commercial sports drinks for rehydration after exercise, but with fewer calories and no artificial ingredients.\n\n### 3. Muscle Recovery\n\nThe potassium in coconut water helps prevent muscle cramps and supports faster recovery after intense workouts.\n\n### 4. Natural Energy Boost\n\nThe natural sugars in coconut water provide quick energy without the crash associated with artificial energy drinks.\n\n## Coconut Water vs. Sports Drinks\n\n**Coconut Water Wins:**\n- ✅ Natural ingredients\n- ✅ No artificial colors or flavors\n- ✅ Lower in sugar\n- ✅ More potassium\n- ✅ Contains beneficial enzymes\n\n**Sports Drinks:**\n- ❌ Artificial ingredients\n- ❌ High in added sugars\n- ❌ Artificial colors\n- ❌ May contain unnecessary additives\n\n## When to Drink Coconut Water\n\n- **Before Exercise**: 30 minutes before for hydration\n- **During Exercise**: For workouts longer than 60 minutes\n- **After Exercise**: Within 30 minutes for optimal recovery\n- **Daily Hydration**: Anytime you need a refreshing, healthy drink\n\n## Choosing Quality Coconut Water\n\nLook for:\n- 100% pure coconut water\n- No added sugars\n- No preservatives\n- Organic certification\n- Fresh or cold-pressed varieties\n\n## Beyond Sports\n\nCoconut water isn''t just for athletes! It''s also great for:\n- Hangover recovery\n- Morning hydration\n- Hot weather refreshment\n- Digestive health\n- Skin health (can be applied topically)\n\n## Conclusion\n\nCoconut water is a natural, nutritious, and delicious way to stay hydrated. Whether you''re an athlete looking for better performance or just someone who wants a healthier beverage option, coconut water is an excellent choice.\n\nTry it today and experience the difference that nature''s sports drink can make!\n\n*Individual results may vary. Consult with a healthcare professional for personalized advice.*',
    'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=1200&h=800&fit=crop',
    'published',
    now() - interval '14 days',
    189,
    ARRAY['coconut water', 'hydration', 'sports nutrition', 'health', 'fitness'],
    'Why Coconut Water is Nature''s Best Sports Drink | Nariyelwala.com',
    'Learn why coconut water is the perfect natural alternative to commercial sports drinks. Packed with electrolytes and nutrients.'
  ),
  
  -- Blog 3: Cooking with Coconut
  (
    'The Ultimate Guide to Cooking with Coconut Products',
    'ultimate-guide-cooking-coconut-products',
    'From coconut oil to coconut flour, discover how to incorporate these versatile ingredients into your everyday cooking. Includes recipes and tips!',
    E'# The Ultimate Guide to Cooking with Coconut Products\n\nCoconut products have taken the culinary world by storm, and for good reason! They''re versatile, delicious, and packed with nutrients. Let''s explore how to use them in your kitchen.\n\n## Coconut Oil in Cooking\n\n### Best Uses\n- **High-heat cooking**: Coconut oil has a high smoke point (350°F/177°C for virgin, 450°F/232°C for refined)\n- **Baking**: Replace butter 1:1 in most recipes\n- **Sautéing**: Perfect for stir-fries and pan-frying\n- **Popcorn**: Makes delicious, healthy popcorn\n\n### Pro Tips\n- Use refined coconut oil for neutral flavor\n- Use virgin coconut oil for a subtle coconut taste\n- Store at room temperature (it solidifies below 76°F/24°C)\n\n## Coconut Milk Magic\n\n### Culinary Applications\n- **Curries**: The base for Thai, Indian, and Caribbean curries\n- **Smoothies**: Adds creaminess and healthy fats\n- **Soups**: Creates rich, dairy-free cream soups\n- **Desserts**: Perfect for puddings, ice cream, and panna cotta\n\n### Recipe: Quick Thai Coconut Curry\n\n**Ingredients:**\n- 1 can coconut milk\n- 2 tbsp curry paste\n- 2 cups vegetables\n- 1 cup protein (tofu, chicken, or shrimp)\n- 1 tbsp coconut oil\n- Fresh basil and lime\n\n**Instructions:**\n1. Heat coconut oil in a pan\n2. Add curry paste and cook for 1 minute\n3. Add coconut milk and bring to simmer\n4. Add vegetables and protein\n5. Cook until done (10-15 minutes)\n6. Garnish with basil and lime\n7. Serve over rice\n\n## Coconut Flour Baking\n\n### What Makes It Special\n- Gluten-free\n- High in fiber\n- Low in carbs\n- Absorbs lots of liquid\n\n### Baking Tips\n- Use 1/4 to 1/3 cup coconut flour for every 1 cup regular flour\n- Add extra eggs (usually 1 egg per 1/4 cup coconut flour)\n- Increase liquid in recipes\n- Let batter rest for 5 minutes before baking\n\n### Simple Coconut Flour Pancakes\n\n**Ingredients:**\n- 1/4 cup coconut flour\n- 4 eggs\n- 1/4 cup coconut milk\n- 1 tbsp honey\n- 1/2 tsp vanilla\n- 1/4 tsp baking powder\n- Pinch of salt\n\n**Instructions:**\n1. Mix all ingredients until smooth\n2. Let batter rest for 5 minutes\n3. Cook on medium heat like regular pancakes\n4. Serve with fresh fruit and maple syrup\n\n## Coconut Sugar as a Sweetener\n\n### Benefits\n- Lower glycemic index than regular sugar\n- Contains minerals and antioxidants\n- Caramel-like flavor\n- 1:1 replacement for brown sugar\n\n### Best Uses\n- Baking (cookies, cakes, muffins)\n- Coffee and tea\n- Sauces and marinades\n- Granola and energy bars\n\n## Shredded Coconut\n\n### Culinary Uses\n- **Baking**: Cookies, cakes, macaroons\n- **Toppings**: Yogurt, oatmeal, smoothie bowls\n- **Coating**: For chicken, fish, or shrimp\n- **Granola**: Homemade granola and trail mix\n\n### Toasting Coconut\n1. Spread on baking sheet\n2. Bake at 325°F (165°C)\n3. Stir every 2-3 minutes\n4. Toast until golden (8-10 minutes)\n5. Cool completely before using\n\n## Coconut Cream\n\n### How to Make It\n1. Refrigerate coconut milk can overnight\n2. Open and scoop out thick cream on top\n3. Use the cream, save the water for smoothies\n\n### Uses\n- Whipped cream alternative\n- Frosting base\n- Coffee creamer\n- Dessert topping\n\n## Storage Tips\n\n- **Coconut Oil**: Room temperature, up to 2 years\n- **Coconut Milk**: Refrigerate after opening, use within 5 days\n- **Coconut Flour**: Airtight container, cool dry place, 6-12 months\n- **Shredded Coconut**: Refrigerate or freeze for longer shelf life\n\n## Conclusion\n\nCoconut products are incredibly versatile and can enhance both sweet and savory dishes. Start experimenting with these ingredients, and you''ll discover endless culinary possibilities!\n\nHappy cooking! 🥥👨‍🍳',
    'https://images.unsplash.com/photo-1599490659213-e2b9527bd087?w=1200&h=800&fit=crop',
    'published',
    now() - interval '21 days',
    312,
    ARRAY['cooking', 'recipes', 'coconut oil', 'coconut milk', 'healthy eating'],
    'The Ultimate Guide to Cooking with Coconut Products | Nariyelwala.com',
    'From coconut oil to coconut flour, discover how to incorporate these versatile ingredients into your everyday cooking.'
  ),
  
  -- Blog 4: Sustainability
  (
    'Sustainable Coconut Farming: How We''re Protecting the Planet',
    'sustainable-coconut-farming-protecting-planet',
    'Learn about sustainable coconut farming practices and how choosing organic coconut products helps protect the environment and support local communities.',
    E'# Sustainable Coconut Farming: How We''re Protecting the Planet\n\nAt Nariyelwala.com, we believe that great products shouldn''t come at the cost of our planet. That''s why we partner with farms that practice sustainable, organic coconut farming.\n\n## What is Sustainable Coconut Farming?\n\nSustainable coconut farming means growing coconuts in a way that:\n- Protects the environment\n- Supports local communities\n- Maintains soil health\n- Conserves water resources\n- Promotes biodiversity\n- Ensures fair wages for farmers\n\n## Our Sustainable Practices\n\n### 1. Organic Farming Methods\n\n**No Chemical Pesticides**\n- We use natural pest control methods\n- Beneficial insects help control pests\n- Neem oil and other natural solutions\n- Companion planting for pest management\n\n**Natural Fertilizers**\n- Composted coconut husks\n- Green manure from cover crops\n- Organic matter from farm waste\n- Minimal external inputs\n\n### 2. Water Conservation\n\n**Rainwater Harvesting**\n- Collection systems on farm buildings\n- Storage tanks for dry season\n- Reduces dependence on groundwater\n\n**Drip Irrigation**\n- Delivers water directly to roots\n- Reduces water waste by 50%\n- Prevents soil erosion\n- Maintains consistent moisture\n\n### 3. Soil Health Management\n\n**Cover Cropping**\n- Legumes fix nitrogen in soil\n- Prevents erosion\n- Adds organic matter\n- Suppresses weeds naturally\n\n**Mulching**\n- Coconut husks as mulch\n- Retains soil moisture\n- Regulates soil temperature\n- Adds nutrients as it decomposes\n\n### 4. Biodiversity Protection\n\n**Intercropping**\n- Growing multiple crops together\n- Bananas, pineapples, and spices between coconut trees\n- Provides additional income for farmers\n- Creates habitat for beneficial wildlife\n\n**Wildlife Corridors**\n- Maintaining natural vegetation\n- Protecting bird and pollinator habitats\n- Supporting local ecosystems\n\n## Zero Waste Philosophy\n\nEvery part of the coconut is used:\n\n**Coconut Meat**\n- Fresh consumption\n- Dried copra\n- Coconut milk and cream\n- Coconut flour\n\n**Coconut Water**\n- Refreshing beverage\n- Natural sports drink\n- Fermented products\n\n**Coconut Shell**\n- Activated charcoal\n- Handicrafts\n- Fuel for cooking\n- Garden mulch\n\n**Coconut Husk (Coir)**\n- Rope and twine\n- Mattress filling\n- Growing medium for plants\n- Erosion control mats\n\n**Coconut Leaves**\n- Thatching for roofs\n- Baskets and mats\n- Brooms\n- Compost material\n\n## Supporting Local Communities\n\n### Fair Trade Practices\n- Fair prices for farmers\n- Long-term partnerships\n- No exploitation\n- Transparent supply chain\n\n### Community Development\n- Education programs\n- Healthcare support\n- Infrastructure improvements\n- Women''s empowerment initiatives\n\n### Knowledge Sharing\n- Training in organic methods\n- Sharing best practices\n- Farmer cooperatives\n- Technical support\n\n## Carbon Footprint Reduction\n\n**Coconut Trees are Carbon Sinks**\n- Each tree absorbs CO2\n- Long lifespan (60-80 years)\n- Continuous carbon sequestration\n- Helps combat climate change\n\n**Local Processing**\n- Reduces transportation emissions\n- Supports local economy\n- Fresher products\n- Lower environmental impact\n\n## Certifications We Value\n\n- **USDA Organic**: No synthetic pesticides or fertilizers\n- **Fair Trade**: Fair wages and working conditions\n- **Rainforest Alliance**: Environmental and social standards\n- **Non-GMO**: No genetic modification\n\n## How You Can Help\n\n### Choose Organic\nBuying organic coconut products supports sustainable farming and protects the environment.\n\n### Support Fair Trade\nFair trade ensures farmers receive fair compensation for their work.\n\n### Reduce Waste\nUse all parts of coconut products you buy. Compost what you can''t use.\n\n### Spread Awareness\nShare information about sustainable farming with friends and family.\n\n### Buy Local When Possible\nSupporting local farmers reduces transportation emissions.\n\n## The Future of Coconut Farming\n\nWe''re committed to:\n- Expanding organic farming practices\n- Investing in renewable energy\n- Developing new sustainable products\n- Supporting more farming communities\n- Continuous improvement in sustainability\n\n## Conclusion\n\nSustainable coconut farming isn''t just good for the planet – it produces better quality products, supports communities, and ensures coconuts will be available for generations to come.\n\nWhen you choose Nariyelwala.com products, you''re not just buying coconuts – you''re supporting a sustainable future.\n\nTogether, we can make a difference! 🌍🥥\n\n*Learn more about our partner farms and their sustainable practices on our website.*',
    'https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=1200&h=800&fit=crop',
    'published',
    now() - interval '28 days',
    156,
    ARRAY['sustainability', 'organic farming', 'environment', 'fair trade', 'eco-friendly'],
    'Sustainable Coconut Farming: Protecting the Planet | Nariyelwala.com',
    'Learn about sustainable coconut farming practices and how choosing organic coconut products helps protect the environment.'
  ),
  
  -- Blog 5: Beauty and Skincare
  (
    'Coconut Beauty Secrets: Natural Skincare and Hair Care',
    'coconut-beauty-secrets-natural-skincare-haircare',
    'Unlock the beauty secrets of coconut! Discover natural DIY recipes for glowing skin, lustrous hair, and overall beauty using coconut products.',
    E'# Coconut Beauty Secrets: Natural Skincare and Hair Care\n\nFor centuries, people in tropical regions have used coconut as their secret to beautiful skin and hair. Today, we''re sharing these time-tested beauty secrets with you!\n\n## Why Coconut for Beauty?\n\n### Natural Benefits\n- **Moisturizing**: Deep hydration without greasiness\n- **Antimicrobial**: Fights acne-causing bacteria\n- **Anti-aging**: Rich in antioxidants\n- **Nourishing**: Vitamins E and K for healthy skin\n- **Gentle**: Suitable for sensitive skin\n\n## Coconut Oil for Skin\n\n### 1. Daily Moisturizer\n\n**How to Use:**\n1. Warm a small amount between palms\n2. Apply to damp skin after shower\n3. Massage gently in circular motions\n4. Let absorb for 5 minutes\n\n**Best For:**\n- Dry skin\n- Elbows and knees\n- Hands and feet\n- Body massage\n\n### 2. Makeup Remover\n\n**Method:**\n1. Apply coconut oil to dry face\n2. Massage gently for 1-2 minutes\n3. Wipe off with warm, damp cloth\n4. Rinse with gentle cleanser\n5. Pat dry\n\n**Benefits:**\n- Removes waterproof makeup\n- Nourishes skin while cleansing\n- No harsh chemicals\n- Cost-effective\n\n### 3. Lip Balm\n\n**DIY Recipe:**\n- 2 tbsp coconut oil\n- 1 tbsp beeswax\n- 1 tsp honey\n- 3 drops peppermint oil (optional)\n\n**Instructions:**\n1. Melt coconut oil and beeswax together\n2. Remove from heat\n3. Add honey and essential oil\n4. Pour into small containers\n5. Let cool and solidify\n\n### 4. Body Scrub\n\n**Recipe:**\n- 1/2 cup coconut oil\n- 1 cup brown sugar\n- 1 tsp vanilla extract\n\n**How to Use:**\n1. Mix all ingredients\n2. Apply to damp skin in shower\n3. Scrub gently in circular motions\n4. Rinse thoroughly\n5. Use 2-3 times per week\n\n## Coconut Oil for Hair\n\n### 1. Deep Conditioning Treatment\n\n**Method:**\n1. Warm 2-3 tbsp coconut oil\n2. Apply to dry hair from roots to tips\n3. Massage scalp for 5 minutes\n4. Cover with shower cap\n5. Leave for 30 minutes to overnight\n6. Shampoo twice to remove\n7. Condition as usual\n\n**Benefits:**\n- Repairs damaged hair\n- Reduces protein loss\n- Adds shine and softness\n- Prevents split ends\n\n### 2. Scalp Treatment\n\n**For Dandruff:**\n- Mix coconut oil with tea tree oil (10:1 ratio)\n- Massage into scalp\n- Leave for 30 minutes\n- Wash out thoroughly\n\n**For Hair Growth:**\n- Warm coconut oil\n- Add few drops of rosemary oil\n- Massage scalp for 10 minutes\n- Leave overnight\n- Wash in morning\n\n### 3. Leave-In Treatment\n\n**For Frizz Control:**\n1. Take tiny amount of coconut oil\n2. Rub between palms until liquid\n3. Apply to hair ends only\n4. Avoid roots to prevent greasiness\n5. Style as usual\n\n## Coconut Water for Skin\n\n### 1. Facial Toner\n\n**Method:**\n- Apply fresh coconut water with cotton pad\n- Use after cleansing\n- Let air dry\n- Follow with moisturizer\n\n**Benefits:**\n- Balances pH\n- Tightens pores\n- Hydrates skin\n- Reduces inflammation\n\n### 2. Face Mask\n\n**Recipe:**\n- 2 tbsp coconut water\n- 1 tbsp honey\n- 1 tbsp yogurt\n\n**Instructions:**\n1. Mix all ingredients\n2. Apply to clean face\n3. Leave for 15-20 minutes\n4. Rinse with lukewarm water\n5. Pat dry and moisturize\n\n## Coconut Milk Beauty Recipes\n\n### 1. Hair Mask\n\n**Ingredients:**\n- 1/2 cup coconut milk\n- 2 tbsp honey\n- 1 tbsp olive oil\n\n**Application:**\n1. Mix ingredients\n2. Apply to damp hair\n3. Cover with shower cap\n4. Leave for 30 minutes\n5. Rinse and shampoo\n\n### 2. Bath Soak\n\n**Recipe:**\n- 1 cup coconut milk\n- 1/2 cup Epsom salt\n- 10 drops lavender oil\n\n**How to Use:**\n1. Add to warm bath water\n2. Soak for 20-30 minutes\n3. Rinse with clean water\n4. Pat dry and moisturize\n\n## Beauty Tips and Tricks\n\n### For Best Results\n\n**Patch Test First**\n- Test on small skin area\n- Wait 24 hours\n- Check for reactions\n\n**Use Quality Products**\n- Choose organic, virgin coconut oil\n- Fresh coconut water is best\n- Store properly to maintain quality\n\n**Be Consistent**\n- Use regularly for best results\n- Give treatments time to work\n- Don''t expect overnight miracles\n\n**Adjust for Your Skin Type**\n- Oily skin: Use sparingly\n- Dry skin: Use generously\n- Combination: Focus on dry areas\n\n## Common Mistakes to Avoid\n\n❌ **Using too much**: A little goes a long way\n❌ **Not removing properly**: Can clog pores\n❌ **Applying to oily skin**: May cause breakouts\n❌ **Using on scalp if prone to oiliness**: Can make hair greasy\n❌ **Expecting instant results**: Natural remedies take time\n\n## Storage Tips\n\n- Store coconut oil at room temperature\n- Keep away from direct sunlight\n- Use clean, dry spoon to scoop\n- Refrigerate coconut water after opening\n- Use within recommended timeframe\n\n## When to See Results\n\n- **Moisturizing**: Immediate\n- **Hair shine**: After first use\n- **Skin texture**: 2-4 weeks\n- **Hair strength**: 4-6 weeks\n- **Anti-aging effects**: 2-3 months\n\n## Conclusion\n\nCoconut products offer natural, effective, and affordable beauty solutions. Whether you''re looking to improve your skin, strengthen your hair, or simply embrace natural beauty care, coconut has something to offer.\n\nStart with one or two treatments and see how your skin and hair respond. You might just discover your new favorite beauty secret!\n\n✨ Embrace natural beauty with coconut! ✨\n\n*Always consult with a dermatologist if you have specific skin concerns or conditions.*',
    'https://images.unsplash.com/photo-1596755389378-c31d21fd1273?w=1200&h=800&fit=crop',
    'published',
    now() - interval '35 days',
    278,
    ARRAY['beauty', 'skincare', 'hair care', 'natural beauty', 'DIY', 'coconut oil'],
    'Coconut Beauty Secrets: Natural Skincare and Hair Care | Nariyelwala.com',
    'Unlock the beauty secrets of coconut! Discover natural DIY recipes for glowing skin and lustrous hair.'
  )
ON CONFLICT (slug) DO NOTHING;

-- ============================================================================
-- SUCCESS MESSAGE
-- ============================================================================

DO $$
BEGIN
  RAISE NOTICE '========================================';
  RAISE NOTICE 'Sample Data Added Successfully!';
  RAISE NOTICE '========================================';
  RAISE NOTICE 'Farms: 5 coconut farms with detailed information';
  RAISE NOTICE 'Blogs: 5 published blog posts with rich content';
  RAISE NOTICE '';
  RAISE NOTICE 'You can now:';
  RAISE NOTICE '- View farms on your website';
  RAISE NOTICE '- Read blog posts';
  RAISE NOTICE '- See products linked to farms';
  RAISE NOTICE '========================================';
END $$;
