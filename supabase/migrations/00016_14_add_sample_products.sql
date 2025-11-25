-- Add sample products
INSERT INTO products (name, slug, description, price, category_id, image_url, stock, size, featured, active) VALUES
-- Coconut Water Products
('Pure Coconut Water', 'pure-coconut-water', 'Refreshing 100% natural coconut water, packed with electrolytes and minerals. Perfect for hydration after workouts or on hot days.', 3.99, (SELECT id FROM categories WHERE slug = 'coconut-water' LIMIT 1), 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=800', 150, '330ml', true, true),
('Organic Coconut Milk', 'organic-coconut-milk', 'Creamy organic coconut milk made from fresh coconuts. Ideal for cooking, smoothies, and coffee.', 5.49, (SELECT id FROM categories WHERE slug = 'coconut-water' LIMIT 1), 'https://images.unsplash.com/photo-1563636619-e9143da7973b?w=800', 120, '400ml', true, true),
('Fresh Young Coconuts', 'fresh-young-coconuts', 'Fresh young green coconuts delivered straight from the farm. Perfect for drinking fresh coconut water.', 8.99, (SELECT id FROM categories WHERE slug = 'coconut-water' LIMIT 1), 'https://images.unsplash.com/photo-1589606663923-283bbd309229?w=800', 100, '1 piece', true, true),

-- Coconut Oil Products
('Virgin Coconut Oil', 'virgin-coconut-oil', 'Cold-pressed virgin coconut oil with natural coconut aroma. Perfect for cooking and baking.', 12.99, (SELECT id FROM categories WHERE slug = 'coconut-oil' LIMIT 1), 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=800', 80, '500ml', true, true),
('Extra Virgin Coconut Oil', 'extra-virgin-coconut-oil', 'Premium extra virgin coconut oil extracted from fresh coconuts. Unrefined and chemical-free.', 15.99, (SELECT id FROM categories WHERE slug = 'coconut-oil' LIMIT 1), 'https://images.unsplash.com/photo-1608181831042-c5b3a4f0b1c5?w=800', 60, '750ml', true, true),

-- Coconut Snacks
('Coconut Chips Original', 'coconut-chips-original', 'Crispy baked coconut chips with no added sugar. A healthy and delicious snack.', 6.99, (SELECT id FROM categories WHERE slug = 'coconut-snacks' LIMIT 1), 'https://images.unsplash.com/photo-1599490659213-e2b9527bd087?w=800', 200, '100g', true, true),
('Toasted Coconut Flakes', 'toasted-coconut-flakes', 'Lightly toasted coconut flakes with a sweet, nutty flavor. Great for baking or snacking.', 5.99, (SELECT id FROM categories WHERE slug = 'coconut-snacks' LIMIT 1), 'https://images.unsplash.com/photo-1582169296194-e4d644c48063?w=800', 180, '150g', false, true),
('Dried Coconut Strips', 'dried-coconut-strips', 'Naturally sweet dried coconut strips. No preservatives or artificial flavors.', 7.49, (SELECT id FROM categories WHERE slug = 'coconut-snacks' LIMIT 1), 'https://images.unsplash.com/photo-1587334207976-c8bf47e4c9c3?w=800', 150, '200g', false, true),

-- Beauty Products
('Coconut Hair Oil', 'coconut-hair-oil', 'Pure coconut oil for hair care. Nourishes and strengthens hair, reduces frizz.', 11.99, (SELECT id FROM categories WHERE slug = 'beauty-products' LIMIT 1), 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=800', 70, '200ml', true, true),
('Coconut Body Butter', 'coconut-body-butter', 'Luxurious coconut body butter that deeply moisturizes and softens skin.', 14.99, (SELECT id FROM categories WHERE slug = 'beauty-products' LIMIT 1), 'https://images.unsplash.com/photo-1571875257727-256c39da42af?w=800', 50, '250ml', false, true),

-- Gift Sets
('Coconut Essentials Gift Set', 'coconut-essentials-gift-set', 'Complete coconut essentials gift set including coconut water, virgin oil, and coconut chips.', 34.99, (SELECT id FROM categories WHERE slug = 'gift-sets' LIMIT 1), 'https://images.unsplash.com/photo-1513885535751-8b9238bd345a?w=800', 40, 'Gift Box', true, true),
('Coconut Beauty Bundle', 'coconut-beauty-bundle', 'Pamper yourself with our coconut beauty bundle featuring hair oil, body butter, and lip balm.', 29.99, (SELECT id FROM categories WHERE slug = 'gift-sets' LIMIT 1), 'https://images.unsplash.com/photo-1512909006721-3d6018887383?w=800', 35, 'Gift Box', false, true)
ON CONFLICT (slug) DO NOTHING;