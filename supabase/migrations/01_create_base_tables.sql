/*
# Create Base Tables for Nariyelwala E-commerce

## 1. New Tables

### profiles
- User profile information
- Links to auth.users
- Includes role (user/admin)

### categories
- Product categories
- Slug for URL-friendly names

### products
- Product catalog
- Links to categories and farms
- Includes pricing, stock, images

### orders
- Customer orders
- Payment information
- Order status tracking

### newsletter_subscribers
- Email newsletter subscriptions

## 2. Security
- RLS enabled on all tables
- Public can read active products and categories
- Users can manage their own profiles and orders
- Admins have full access

*/

-- Create ENUM types
CREATE TYPE user_role AS ENUM ('user', 'admin');
CREATE TYPE order_status AS ENUM ('pending', 'completed', 'cancelled', 'refunded');

-- Create profiles table
CREATE TABLE IF NOT EXISTS profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email text UNIQUE,
  full_name text,
  phone text,
  role user_role DEFAULT 'user'::user_role NOT NULL,
  address text,
  city text,
  country text,
  postal_code text,
  bio text,
  notification_preference text DEFAULT 'email',
  marketing_emails boolean DEFAULT false,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create categories table
CREATE TABLE IF NOT EXISTS categories (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  slug text UNIQUE NOT NULL,
  description text,
  image_url text,
  created_at timestamptz DEFAULT now()
);

-- Create products table
CREATE TABLE IF NOT EXISTS products (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  category_id uuid REFERENCES categories(id) ON DELETE SET NULL,
  farm_id uuid,
  name text NOT NULL,
  slug text UNIQUE NOT NULL,
  description text,
  price decimal(10,2) NOT NULL,
  currency text DEFAULT 'INR',
  image_url text,
  images text[] DEFAULT '{}',
  stock integer DEFAULT 0,
  nutritional_info jsonb,
  ingredients text,
  size text,
  featured boolean DEFAULT false,
  active boolean DEFAULT true,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create orders table
CREATE TABLE IF NOT EXISTS orders (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  items jsonb NOT NULL,
  total_amount decimal(10,2) NOT NULL,
  currency text DEFAULT 'INR',
  status order_status DEFAULT 'pending'::order_status,
  razorpay_order_id text,
  razorpay_payment_id text,
  razorpay_signature text,
  customer_email text,
  customer_name text,
  customer_phone text,
  shipping_address jsonb,
  completed_at timestamptz,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create newsletter_subscribers table
CREATE TABLE IF NOT EXISTS newsletter_subscribers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text UNIQUE NOT NULL,
  subscribed_at timestamptz DEFAULT now(),
  active boolean DEFAULT true
);

-- Enable RLS
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE newsletter_subscribers ENABLE ROW LEVEL SECURITY;

-- Create admin check function
CREATE OR REPLACE FUNCTION is_admin(uid uuid)
RETURNS boolean LANGUAGE sql SECURITY DEFINER AS $$
  SELECT EXISTS (
    SELECT 1 FROM profiles p
    WHERE p.id = uid AND p.role = 'admin'::user_role
  );
$$;

-- Profiles policies
CREATE POLICY "Users can view own profile" ON profiles
  FOR SELECT USING (auth.uid() = id OR is_admin(auth.uid()));

CREATE POLICY "Users can update own profile" ON profiles
  FOR UPDATE USING (auth.uid() = id) 
  WITH CHECK (role IS NOT DISTINCT FROM (SELECT role FROM profiles WHERE id = auth.uid()));

CREATE POLICY "Admins can manage all profiles" ON profiles
  FOR ALL USING (is_admin(auth.uid()));

-- Categories policies
CREATE POLICY "Categories are viewable by everyone" ON categories
  FOR SELECT USING (true);

CREATE POLICY "Admins can manage categories" ON categories
  FOR ALL USING (is_admin(auth.uid()));

-- Products policies
CREATE POLICY "Active products are viewable by everyone" ON products
  FOR SELECT USING (active = true OR is_admin(auth.uid()));

CREATE POLICY "Admins can manage products" ON products
  FOR ALL USING (is_admin(auth.uid()));

-- Orders policies
CREATE POLICY "Users can view own orders" ON orders
  FOR SELECT USING (user_id = auth.uid() OR is_admin(auth.uid()));

CREATE POLICY "Users can create orders" ON orders
  FOR INSERT WITH CHECK (user_id = auth.uid() OR user_id IS NULL);

CREATE POLICY "Users can update own pending orders" ON orders
  FOR UPDATE USING (user_id = auth.uid() AND status = 'pending'::order_status);

CREATE POLICY "Admins can manage all orders" ON orders
  FOR ALL USING (is_admin(auth.uid()));

-- Newsletter policies
CREATE POLICY "Anyone can subscribe to newsletter" ON newsletter_subscribers
  FOR INSERT WITH CHECK (true);

CREATE POLICY "Admins can view subscribers" ON newsletter_subscribers
  FOR SELECT USING (is_admin(auth.uid()));

-- Insert default categories
INSERT INTO categories (name, slug, description, image_url) VALUES
  ('Coconut Water', 'coconut-water', 'Fresh and natural coconut water', 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=800'),
  ('Coconut Oil', 'coconut-oil', 'Pure virgin coconut oil', 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=800'),
  ('Coconut Snacks', 'coconut-snacks', 'Delicious coconut-based snacks', 'https://images.unsplash.com/photo-1599490659213-e2b9527bd087?w=800'),
  ('Beauty Products', 'beauty-products', 'Natural coconut beauty products', 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=800'),
  ('Gift Sets', 'gift-sets', 'Curated coconut product gift sets', 'https://images.unsplash.com/photo-1513885535751-8b9238bd345a?w=800')
ON CONFLICT (slug) DO NOTHING;
