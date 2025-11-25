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
