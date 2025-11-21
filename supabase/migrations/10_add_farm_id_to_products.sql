/*
# Add farm_id to products table

1. Table Modifications
- Add `farm_id` (uuid, nullable, references farms) to `products` table

2. Notes
- This allows products to be linked to specific farms
- farm_id is optional (nullable) so products can exist without a farm
*/

ALTER TABLE products ADD COLUMN IF NOT EXISTS farm_id uuid REFERENCES farms(id) ON DELETE SET NULL;
