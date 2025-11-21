export type UserRole = 'user' | 'admin';

export type OrderStatus = 'pending' | 'completed' | 'cancelled' | 'refunded';

export interface Profile {
  id: string;
  email: string | null;
  full_name: string | null;
  phone: string | null;
  role: UserRole;
  address: string | null;
  city: string | null;
  country: string | null;
  postal_code: string | null;
  bio: string | null;
  notification_preference: string | null;
  marketing_emails: boolean | null;
  created_at: string;
  updated_at: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  image_url: string | null;
  created_at: string;
}

export interface Farm {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  location: string | null;
  country: string | null;
  image_url: string | null;
  cover_image_url: string | null;
  certifications: string[] | null;
  rating: number;
  total_reviews: number;
  minimum_order_kg: number;
  price_per_kg: number;
  available_stock_kg: number;
  is_active: boolean;
  featured: boolean;
  established_year: number | null;
  farm_size_hectares: number | null;
  created_at: string;
  updated_at: string;
}

export interface Product {
  id: string;
  category_id: string | null;
  farm_id: string | null;
  name: string;
  slug: string;
  description: string | null;
  price: number;
  currency: string;
  image_url: string | null;
  images: string[];
  stock: number;
  nutritional_info: Record<string, any> | null;
  ingredients: string | null;
  size: string | null;
  featured: boolean;
  active: boolean;
  created_at: string;
  updated_at: string;
}

export interface OrderItem {
  name: string;
  price: number;
  quantity: number;
  image_url?: string;
}

export interface Order {
  id: string;
  user_id: string | null;
  items: OrderItem[];
  total_amount: number;
  currency: string;
  status: OrderStatus;
  razorpay_order_id: string | null;
  razorpay_payment_id: string | null;
  razorpay_signature: string | null;
  customer_email: string | null;
  customer_name: string | null;
  customer_phone: string | null;
  shipping_address: Record<string, any> | null;
  completed_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface CartItem {
  id: string;
  user_id: string;
  product_id: string;
  quantity: number;
  created_at: string;
  updated_at: string;
}

export interface CartItemWithProduct extends CartItem {
  product: Product;
}

export interface WishlistItem {
  id: string;
  user_id: string;
  product_id: string;
  created_at: string;
}

export interface WishlistItemWithProduct extends WishlistItem {
  product: Product;
}

export interface Review {
  id: string;
  product_id: string;
  user_id: string;
  rating: number;
  comment: string | null;
  created_at: string;
  updated_at: string;
}

export interface ReviewWithProfile extends Review {
  profile: Profile;
}

export interface NewsletterSubscriber {
  id: string;
  email: string;
  subscribed_at: string;
}

export type FarmOrderStatus = 'pending' | 'confirmed' | 'processing' | 'shipped' | 'delivered' | 'cancelled';

export interface Farm {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  location: string | null;
  country: string | null;
  image_url: string | null;
  cover_image_url: string | null;
  certifications: string[];
  rating: number;
  total_reviews: number;
  minimum_order_kg: number;
  price_per_kg: number;
  available_stock_kg: number;
  is_active: boolean;
  featured: boolean;
  established_year: number | null;
  farm_size_hectares: number | null;
  created_at: string;
  updated_at: string;
}

export interface FarmReview {
  id: string;
  farm_id: string;
  user_id: string;
  rating: number;
  comment: string | null;
  created_at: string;
}

export interface FarmReviewWithProfile extends FarmReview {
  profile: Profile;
}

export interface FarmOrder {
  id: string;
  farm_id: string | null;
  user_id: string | null;
  quantity_kg: number;
  total_amount: number;
  status: FarmOrderStatus;
  shipping_address: Record<string, any> | null;
  customer_email: string | null;
  customer_name: string | null;
  stripe_session_id: string | null;
  stripe_payment_intent_id: string | null;
  completed_at: string | null;
  created_at: string;
}

export interface FarmOrderWithFarm extends FarmOrder {
  farm: Farm;
}

export interface Blog {
  id: string;
  title: string;
  slug: string;
  excerpt: string | null;
  content: string;
  featured_image: string | null;
  author_id: string | null;
  status: 'draft' | 'published' | 'archived';
  published_at: string | null;
  views: number;
  tags: string[] | null;
  meta_title: string | null;
  meta_description: string | null;
  created_at: string;
  updated_at: string;
}

export interface BlogWithAuthor extends Blog {
  author: Profile | null;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string | null;
  content: string;
  image_url: string | null;
  author_id: string | null;
  published: boolean;
  published_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface BlogPostWithAuthor extends BlogPost {
  author: Profile | null;
}

export interface ProductComparison {
  id: string;
  user_id: string;
  product_ids: string[];
  created_at: string;
}

export interface RecentlyViewed {
  id: string;
  user_id: string;
  product_id: string;
  viewed_at: string;
}

export interface RecentlyViewedWithProduct extends RecentlyViewed {
  product: Product;
}

export interface HeroSlide {
  id: string;
  title: string;
  subtitle: string | null;
  image_url: string;
  cta_text: string | null;
  cta_link: string | null;
  order_index: number;
  active: boolean;
  created_at: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string | null;
  content: string;
  rating: number;
  avatar: string | null;
  active: boolean;
  created_at: string;
}

export interface SiteSetting {
  id: string;
  key: string;
  value: Record<string, any>;
  updated_at: string;
}

export interface OrderItemDB {
  id: string;
  order_id: string;
  product_id: string | null;
  quantity: number;
  price: number;
  created_at: string;
}

export interface OrderItemWithProduct extends OrderItemDB {
  product: Product | null;
}
