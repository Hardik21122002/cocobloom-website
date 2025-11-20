import { supabase } from "./supabase";
import type {
  Profile,
  Category,
  Product,
  Order,
  CartItem,
  CartItemWithProduct,
  WishlistItem,
  WishlistItemWithProduct,
  Review,
  ReviewWithProfile,
  NewsletterSubscriber,
  Farm,
  FarmReview,
  FarmReviewWithProfile,
  FarmOrder,
  FarmOrderWithFarm,
  BlogPost,
  BlogPostWithAuthor,
  RecentlyViewedWithProduct,
} from "@/types/types";

// Profile API
export const getProfile = async (userId: string): Promise<Profile | null> => {
  const { data, error } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", userId)
    .maybeSingle();
  
  if (error) throw error;
  return data;
};

export const updateProfile = async (userId: string, updates: Partial<Profile>): Promise<Profile | null> => {
  const { data, error } = await supabase
    .from("profiles")
    .update(updates)
    .eq("id", userId)
    .select()
    .maybeSingle();
  
  if (error) throw error;
  return data;
};

export const getAllProfiles = async (): Promise<Profile[]> => {
  const { data, error } = await supabase
    .from("profiles")
    .select("*")
    .order("created_at", { ascending: false });
  
  if (error) throw error;
  return Array.isArray(data) ? data : [];
};

// Category API
export const getCategories = async (): Promise<Category[]> => {
  const { data, error } = await supabase
    .from("categories")
    .select("*")
    .order("name", { ascending: true });
  
  if (error) throw error;
  return Array.isArray(data) ? data : [];
};

export const getCategoryBySlug = async (slug: string): Promise<Category | null> => {
  const { data, error } = await supabase
    .from("categories")
    .select("*")
    .eq("slug", slug)
    .maybeSingle();
  
  if (error) throw error;
  return data;
};

// Product API
export const getProducts = async (filters?: {
  categoryId?: string;
  featured?: boolean;
  limit?: number;
}): Promise<Product[]> => {
  let query = supabase.from("products").select("*").eq("active", true);
  
  if (filters?.categoryId) {
    query = query.eq("category_id", filters.categoryId);
  }
  
  if (filters?.featured !== undefined) {
    query = query.eq("featured", filters.featured);
  }
  
  query = query.order("created_at", { ascending: false });
  
  if (filters?.limit) {
    query = query.limit(filters.limit);
  }
  
  const { data, error } = await query;
  
  if (error) throw error;
  return Array.isArray(data) ? data : [];
};

export const getProductBySlug = async (slug: string): Promise<Product | null> => {
  const { data, error } = await supabase
    .from("products")
    .select("*")
    .eq("slug", slug)
    .eq("active", true)
    .maybeSingle();
  
  if (error) throw error;
  return data;
};

export const getProductById = async (id: string): Promise<Product | null> => {
  const { data, error } = await supabase
    .from("products")
    .select("*")
    .eq("id", id)
    .maybeSingle();
  
  if (error) throw error;
  return data;
};

export const createProduct = async (product: Partial<Product>): Promise<Product | null> => {
  const { data, error } = await supabase
    .from("products")
    .insert(product)
    .select()
    .maybeSingle();
  
  if (error) throw error;
  return data;
};

export const updateProduct = async (id: string, updates: Partial<Product>): Promise<Product | null> => {
  const { data, error } = await supabase
    .from("products")
    .update(updates)
    .eq("id", id)
    .select()
    .maybeSingle();
  
  if (error) throw error;
  return data;
};

export const deleteProduct = async (id: string): Promise<void> => {
  const { error } = await supabase
    .from("products")
    .delete()
    .eq("id", id);
  
  if (error) throw error;
};

// Cart API
export const getCartItems = async (userId: string): Promise<CartItemWithProduct[]> => {
  const { data, error } = await supabase
    .from("cart_items")
    .select("*, product:products(*)")
    .eq("user_id", userId)
    .order("created_at", { ascending: false });
  
  if (error) throw error;
  return Array.isArray(data) ? data : [];
};

export const addToCart = async (userId: string, productId: string, quantity: number): Promise<CartItem | null> => {
  const { data: existing } = await supabase
    .from("cart_items")
    .select("*")
    .eq("user_id", userId)
    .eq("product_id", productId)
    .maybeSingle();
  
  if (existing) {
    const { data, error } = await supabase
      .from("cart_items")
      .update({ quantity: existing.quantity + quantity })
      .eq("id", existing.id)
      .select()
      .maybeSingle();
    
    if (error) throw error;
    return data;
  }
  
  const { data, error } = await supabase
    .from("cart_items")
    .insert({ user_id: userId, product_id: productId, quantity })
    .select()
    .maybeSingle();
  
  if (error) throw error;
  return data;
};

export const updateCartItem = async (id: string, quantity: number): Promise<CartItem | null> => {
  const { data, error } = await supabase
    .from("cart_items")
    .update({ quantity })
    .eq("id", id)
    .select()
    .maybeSingle();
  
  if (error) throw error;
  return data;
};

export const removeFromCart = async (id: string): Promise<void> => {
  const { error } = await supabase
    .from("cart_items")
    .delete()
    .eq("id", id);
  
  if (error) throw error;
};

export const clearCart = async (userId: string): Promise<void> => {
  const { error } = await supabase
    .from("cart_items")
    .delete()
    .eq("user_id", userId);
  
  if (error) throw error;
};

// Wishlist API
export const getWishlistItems = async (userId: string): Promise<WishlistItemWithProduct[]> => {
  const { data, error } = await supabase
    .from("wishlist")
    .select("*, product:products(*)")
    .eq("user_id", userId)
    .order("created_at", { ascending: false });
  
  if (error) throw error;
  return Array.isArray(data) ? data : [];
};

export const addToWishlist = async (userId: string, productId: string): Promise<WishlistItem | null> => {
  const { data, error } = await supabase
    .from("wishlist")
    .insert({ user_id: userId, product_id: productId })
    .select()
    .maybeSingle();
  
  if (error) throw error;
  return data;
};

export const removeFromWishlist = async (id: string): Promise<void> => {
  const { error } = await supabase
    .from("wishlist")
    .delete()
    .eq("id", id);
  
  if (error) throw error;
};

export const isInWishlist = async (userId: string, productId: string): Promise<boolean> => {
  const { data } = await supabase
    .from("wishlist")
    .select("id")
    .eq("user_id", userId)
    .eq("product_id", productId)
    .maybeSingle();
  
  return !!data;
};

// Order API
export const getOrders = async (userId: string): Promise<Order[]> => {
  const { data, error } = await supabase
    .from("orders")
    .select("*")
    .eq("user_id", userId)
    .order("created_at", { ascending: false });
  
  if (error) throw error;
  return Array.isArray(data) ? data : [];
};

export const getAllOrders = async (): Promise<Order[]> => {
  const { data, error } = await supabase
    .from("orders")
    .select("*")
    .order("created_at", { ascending: false });
  
  if (error) throw error;
  return Array.isArray(data) ? data : [];
};

export const getOrderById = async (id: string): Promise<Order | null> => {
  const { data, error } = await supabase
    .from("orders")
    .select("*")
    .eq("id", id)
    .maybeSingle();
  
  if (error) throw error;
  return data;
};

// Review API
export const getProductReviews = async (productId: string): Promise<ReviewWithProfile[]> => {
  const { data, error } = await supabase
    .from("reviews")
    .select("*, profile:profiles(*)")
    .eq("product_id", productId)
    .order("created_at", { ascending: false });
  
  if (error) throw error;
  return Array.isArray(data) ? data : [];
};

export const createReview = async (review: Partial<Review>): Promise<Review | null> => {
  const { data, error } = await supabase
    .from("reviews")
    .insert(review)
    .select()
    .maybeSingle();
  
  if (error) throw error;
  return data;
};

export const updateReview = async (id: string, updates: Partial<Review>): Promise<Review | null> => {
  const { data, error } = await supabase
    .from("reviews")
    .update(updates)
    .eq("id", id)
    .select()
    .maybeSingle();
  
  if (error) throw error;
  return data;
};

export const deleteReview = async (id: string): Promise<void> => {
  const { error } = await supabase
    .from("reviews")
    .delete()
    .eq("id", id);
  
  if (error) throw error;
};

// Newsletter API
export const subscribeToNewsletter = async (email: string): Promise<NewsletterSubscriber | null> => {
  const { data, error } = await supabase
    .from("newsletter_subscribers")
    .insert({ email })
    .select()
    .maybeSingle();
  
  if (error) throw error;
  return data;
};

export const getNewsletterSubscribers = async (): Promise<NewsletterSubscriber[]> => {
  const { data, error } = await supabase
    .from("newsletter_subscribers")
    .select("*")
    .order("subscribed_at", { ascending: false });
  
  if (error) throw error;
  return Array.isArray(data) ? data : [];
};

// Farm API
export const getFarms = async (featured?: boolean): Promise<Farm[]> => {
  let query = supabase
    .from("farms")
    .select("*")
    .eq("is_active", true);
  
  if (featured !== undefined) {
    query = query.eq("featured", featured);
  }
  
  const { data, error } = await query.order("created_at", { ascending: false });
  
  if (error) throw error;
  return Array.isArray(data) ? data : [];
};

export const getFarmBySlug = async (slug: string): Promise<Farm | null> => {
  const { data, error } = await supabase
    .from("farms")
    .select("*")
    .eq("slug", slug)
    .eq("is_active", true)
    .maybeSingle();
  
  if (error) throw error;
  return data;
};

export const createFarm = async (farm: Partial<Farm>): Promise<Farm | null> => {
  const { data, error } = await supabase
    .from("farms")
    .insert(farm)
    .select()
    .maybeSingle();
  
  if (error) throw error;
  return data;
};

export const updateFarm = async (id: string, updates: Partial<Farm>): Promise<Farm | null> => {
  const { data, error } = await supabase
    .from("farms")
    .update(updates)
    .eq("id", id)
    .select()
    .maybeSingle();
  
  if (error) throw error;
  return data;
};

// Farm Review API
export const getFarmReviews = async (farmId: string): Promise<FarmReviewWithProfile[]> => {
  const { data, error } = await supabase
    .from("farm_reviews")
    .select(`
      *,
      profile:profiles(*)
    `)
    .eq("farm_id", farmId)
    .order("created_at", { ascending: false });
  
  if (error) throw error;
  return Array.isArray(data) ? data : [];
};

export const createFarmReview = async (review: Partial<FarmReview>): Promise<FarmReview | null> => {
  const { data, error } = await supabase
    .from("farm_reviews")
    .insert(review)
    .select()
    .maybeSingle();
  
  if (error) throw error;
  return data;
};

// Farm Order API
export const getFarmOrders = async (userId: string): Promise<FarmOrderWithFarm[]> => {
  const { data, error } = await supabase
    .from("farm_orders")
    .select(`
      *,
      farm:farms(*)
    `)
    .eq("user_id", userId)
    .order("created_at", { ascending: false });
  
  if (error) throw error;
  return Array.isArray(data) ? data : [];
};

export const getAllFarmOrders = async (): Promise<FarmOrderWithFarm[]> => {
  const { data, error } = await supabase
    .from("farm_orders")
    .select(`
      *,
      farm:farms(*)
    `)
    .order("created_at", { ascending: false });
  
  if (error) throw error;
  return Array.isArray(data) ? data : [];
};

export const createFarmOrder = async (order: Partial<FarmOrder>): Promise<FarmOrder | null> => {
  const { data, error } = await supabase
    .from("farm_orders")
    .insert(order)
    .select()
    .maybeSingle();
  
  if (error) throw error;
  return data;
};

export const updateFarmOrderStatus = async (
  orderId: string,
  status: string,
  paymentIntentId?: string
): Promise<FarmOrder | null> => {
  const updates: any = { status };
  
  if (status === 'completed' || status === 'delivered') {
    updates.completed_at = new Date().toISOString();
  }
  
  if (paymentIntentId) {
    updates.stripe_payment_intent_id = paymentIntentId;
  }
  
  const { data, error } = await supabase
    .from("farm_orders")
    .update(updates)
    .eq("id", orderId)
    .select()
    .maybeSingle();
  
  if (error) throw error;
  return data;
};

// Blog API
export const getBlogPosts = async (published?: boolean): Promise<BlogPost[]> => {
  let query = supabase.from("blog_posts").select("*");
  
  if (published !== undefined) {
    query = query.eq("published", published);
  }
  
  const { data, error } = await query.order("published_at", { ascending: false });
  
  if (error) throw error;
  return Array.isArray(data) ? data : [];
};

export const getBlogPostBySlug = async (slug: string): Promise<BlogPostWithAuthor | null> => {
  const { data, error } = await supabase
    .from("blog_posts")
    .select(`
      *,
      author:profiles(*)
    `)
    .eq("slug", slug)
    .eq("published", true)
    .maybeSingle();
  
  if (error) throw error;
  return data;
};

export const createBlogPost = async (post: Partial<BlogPost>): Promise<BlogPost | null> => {
  const { data, error } = await supabase
    .from("blog_posts")
    .insert(post)
    .select()
    .maybeSingle();
  
  if (error) throw error;
  return data;
};

export const updateBlogPost = async (id: string, updates: Partial<BlogPost>): Promise<BlogPost | null> => {
  const { data, error } = await supabase
    .from("blog_posts")
    .update(updates)
    .eq("id", id)
    .select()
    .maybeSingle();
  
  if (error) throw error;
  return data;
};

// Recently Viewed API
export const getRecentlyViewed = async (userId: string): Promise<RecentlyViewedWithProduct[]> => {
  const { data, error } = await supabase
    .from("recently_viewed")
    .select(`
      *,
      product:products(*)
    `)
    .eq("user_id", userId)
    .order("viewed_at", { ascending: false })
    .limit(10);
  
  if (error) throw error;
  return Array.isArray(data) ? data : [];
};

export const trackProductView = async (userId: string, productId: string): Promise<void> => {
  const { error } = await supabase.rpc("track_product_view", {
    p_user_id: userId,
    p_product_id: productId,
  });
  
  if (error) throw error;
};
