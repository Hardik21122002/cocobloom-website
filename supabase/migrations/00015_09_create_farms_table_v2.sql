-- Create farms table
CREATE TABLE IF NOT EXISTS farms (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  slug text UNIQUE NOT NULL,
  description text,
  location text,
  country text,
  image_url text,
  cover_image_url text,
  certifications text[],
  rating decimal(3,2) DEFAULT 5.0,
  total_reviews integer DEFAULT 0,
  minimum_order_kg integer DEFAULT 10,
  price_per_kg decimal(10,2) DEFAULT 0,
  available_stock_kg integer DEFAULT 1000,
  is_active boolean DEFAULT true,
  featured boolean DEFAULT false,
  established_year integer,
  farm_size_hectares decimal(10,2),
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
CREATE INDEX IF NOT EXISTS idx_farms_is_active ON farms(is_active);
CREATE INDEX IF NOT EXISTS idx_products_farm_id ON products(farm_id);

-- Enable RLS
ALTER TABLE farms ENABLE ROW LEVEL SECURITY;

-- Farms policies
DROP POLICY IF EXISTS "Farms are viewable by everyone" ON farms;
CREATE POLICY "Farms are viewable by everyone" ON farms
  FOR SELECT USING (is_active = true OR is_admin(auth.uid()));

DROP POLICY IF EXISTS "Admins can manage farms" ON farms;
CREATE POLICY "Admins can manage farms" ON farms
  FOR ALL USING (is_admin(auth.uid()));

-- Insert sample farms
INSERT INTO farms (name, slug, description, location, country, image_url, certifications, rating, total_reviews, minimum_order_kg, price_per_kg, available_stock_kg, is_active, featured, established_year, farm_size_hectares)
VALUES
  (
    'Green Valley Coconut Farm',
    'green-valley-farm',
    'A family-owned organic coconut farm nestled in the lush valleys of Kerala. We have been growing premium coconuts for over 30 years using traditional sustainable farming methods.',
    'Thrissur District, Kerala',
    'India',
    'https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=800',
    ARRAY['Organic', 'Fair Trade'],
    4.8,
    156,
    10,
    45.00,
    5000,
    true,
    true,
    1990,
    25.5
  ),
  (
    'Coastal Breeze Plantation',
    'coastal-breeze-plantation',
    'Located along the pristine coastline, our plantation benefits from the perfect tropical climate. We specialize in tender coconuts and virgin coconut oil production.',
    'Alappuzha',
    'India',
    'https://images.unsplash.com/photo-1560493676-04071c5f467b?w=800',
    ARRAY['Organic', 'Sustainable'],
    4.9,
    203,
    15,
    48.00,
    3500,
    true,
    true,
    1985,
    30.0
  ),
  (
    'Sunrise Organic Farms',
    'sunrise-organic-farms',
    'Certified organic farm committed to sustainable agriculture. We grow coconuts without any chemical fertilizers or pesticides, ensuring the purest products for our customers.',
    'Coimbatore, Tamil Nadu',
    'India',
    'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800',
    ARRAY['Organic', 'Rainforest Alliance'],
    4.7,
    128,
    20,
    42.00,
    4200,
    true,
    false,
    2005,
    18.0
  ),
  (
    'Heritage Coconut Estate',
    'heritage-coconut-estate',
    'A heritage estate with over 100 years of coconut farming tradition. We combine time-tested methods with modern organic practices to deliver exceptional quality.',
    'Pollachi, Tamil Nadu',
    'India',
    'https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?w=800',
    ARRAY['Organic', 'Heritage'],
    5.0,
    89,
    10,
    52.00,
    2800,
    true,
    true,
    1920,
    40.0
  ),
  (
    'Paradise Coconut Gardens',
    'paradise-coconut-gardens',
    'Modern coconut farm using innovative farming techniques while maintaining organic standards. We focus on quality over quantity and sustainable practices.',
    'Kanyakumari, Tamil Nadu',
    'India',
    'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=800',
    ARRAY['Organic'],
    4.6,
    95,
    25,
    40.00,
    6000,
    true,
    false,
    2010,
    22.5
  )
ON CONFLICT (slug) DO NOTHING;