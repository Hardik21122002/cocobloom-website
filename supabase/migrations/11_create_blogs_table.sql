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
