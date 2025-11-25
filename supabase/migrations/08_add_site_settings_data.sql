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
