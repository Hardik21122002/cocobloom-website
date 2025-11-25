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
