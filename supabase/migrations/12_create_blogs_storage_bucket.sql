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
