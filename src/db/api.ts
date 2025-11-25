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
  Blog,
  BlogWithAuthor,
  BlogPost,
  BlogPostWithAuthor,
  RecentlyViewedWithProduct,
  HeroSlide,
  Testimonial,
  SiteSetting,
  UserRole,
  OrderStatus,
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

export const deleteFarm = async (id: string): Promise<void> => {
  const { error } = await supabase
    .from("farms")
    .delete()
    .eq("id", id);
  
  if (error) throw error;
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

// ============================================
// ADMIN API FUNCTIONS
// ============================================

// Hero Slides Management
export const getHeroSlides = async (activeOnly = false) => {
  let query = supabase
    .from('hero_slides')
    .select('*')
    .order('order_index', { ascending: true });
  
  if (activeOnly) {
    query = query.eq('active', true);
  }
  
  const { data, error } = await query;
  if (error) throw error;
  return Array.isArray(data) ? data : [];
};

export const createHeroSlide = async (slide: Omit<HeroSlide, 'id' | 'created_at'>) => {
  const { data, error } = await supabase
    .from('hero_slides')
    .insert([slide])
    .select()
    .maybeSingle();
  
  if (error) throw error;
  return data;
};

export const updateHeroSlide = async (id: string, updates: Partial<HeroSlide>) => {
  const { data, error } = await supabase
    .from('hero_slides')
    .update(updates)
    .eq('id', id)
    .select()
    .maybeSingle();
  
  if (error) throw error;
  return data;
};

export const deleteHeroSlide = async (id: string) => {
  const { error } = await supabase
    .from('hero_slides')
    .delete()
    .eq('id', id);
  
  if (error) throw error;
};

// Testimonials Management
export const getTestimonials = async (activeOnly = false) => {
  let query = supabase
    .from('testimonials')
    .select('*')
    .order('created_at', { ascending: false });
  
  if (activeOnly) {
    query = query.eq('active', true);
  }
  
  const { data, error } = await query;
  if (error) throw error;
  return Array.isArray(data) ? data : [];
};

export const createTestimonial = async (testimonial: Omit<Testimonial, 'id' | 'created_at'>) => {
  const { data, error } = await supabase
    .from('testimonials')
    .insert([testimonial])
    .select()
    .maybeSingle();
  
  if (error) throw error;
  return data;
};

export const updateTestimonial = async (id: string, updates: Partial<Testimonial>) => {
  const { data, error } = await supabase
    .from('testimonials')
    .update(updates)
    .eq('id', id)
    .select()
    .maybeSingle();
  
  if (error) throw error;
  return data;
};

export const deleteTestimonial = async (id: string) => {
  const { error } = await supabase
    .from('testimonials')
    .delete()
    .eq('id', id);
  
  if (error) throw error;
};

// Site Settings Management
export const getSiteSettings = async () => {
  const { data, error } = await supabase
    .from('site_settings')
    .select('*')
    .order('key', { ascending: true });
  
  if (error) throw error;
  return Array.isArray(data) ? data : [];
};

export const getSiteSetting = async (key: string) => {
  const { data, error } = await supabase
    .from('site_settings')
    .select('*')
    .eq('key', key)
    .maybeSingle();
  
  if (error) throw error;
  return data;
};

export const updateSiteSetting = async (key: string, value: Record<string, any>) => {
  const { data, error } = await supabase
    .from('site_settings')
    .upsert(
      { key, value, updated_at: new Date().toISOString() },
      { onConflict: 'key' }
    )
    .select()
    .maybeSingle();
  
  if (error) throw error;
  return data;
};

// Admin Order Management (additional functions)

export const updateOrderStatus = async (orderId: string, status: OrderStatus) => {
  const { data, error } = await supabase
    .from('orders')
    .update({ status })
    .eq('id', orderId)
    .select()
    .maybeSingle();
  
  if (error) throw error;
  return data;
};

export const getOrderItems = async (orderId: string) => {
  const { data, error } = await supabase
    .from('order_items')
    .select(`
      *,
      product:product_id (
        id,
        name,
        image_url,
        price
      )
    `)
    .eq('order_id', orderId)
    .order('created_at', { ascending: true });
  
  if (error) throw error;
  return Array.isArray(data) ? data : [];
};

// Admin User Management
export const getAllUsers = async () => {
  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .order('created_at', { ascending: false });
  
  if (error) throw error;
  return Array.isArray(data) ? data : [];
};

export const updateUserRole = async (userId: string, role: UserRole) => {
  const { data, error } = await supabase
    .from('profiles')
    .update({ role })
    .eq('id', userId)
    .select()
    .maybeSingle();
  
  if (error) throw error;
  return data;
};

// Newsletter Subscribers Management
export const getAllNewsletterSubscribers = async () => {
  const { data, error } = await supabase
    .from('newsletter_subscribers')
    .select('*')
    .order('subscribed_at', { ascending: false });
  
  if (error) throw error;
  return Array.isArray(data) ? data : [];
};

export const deleteNewsletterSubscriber = async (id: string) => {
  const { error } = await supabase
    .from('newsletter_subscribers')
    .delete()
    .eq('id', id);
  
  if (error) throw error;
};

// Image Upload Helper
export const uploadImage = async (
  bucket: string,
  path: string,
  file: File
): Promise<string> => {
  const { data, error } = await supabase.storage
    .from(bucket)
    .upload(path, file, {
      cacheControl: '3600',
      upsert: true
    });

  if (error) throw error;

  const { data: { publicUrl } } = supabase.storage
    .from(bucket)
    .getPublicUrl(data.path);

  return publicUrl;
};

export const deleteImage = async (bucket: string, path: string) => {
  const { error } = await supabase.storage
    .from(bucket)
    .remove([path]);

  if (error) throw error;
};

// Dashboard Statistics
export const getDashboardStats = async () => {
  const [productsCount, ordersCount, usersCount, subscribersCount] = await Promise.all([
    supabase.from('products').select('id', { count: 'exact', head: true }),
    supabase.from('orders').select('id', { count: 'exact', head: true }),
    supabase.from('profiles').select('id', { count: 'exact', head: true }),
    supabase.from('newsletter_subscribers').select('id', { count: 'exact', head: true }),
  ]);

  const { data: recentOrders } = await supabase
    .from('orders')
    .select('total_amount')
    .order('created_at', { ascending: false })
    .limit(30);

  const totalRevenue = recentOrders?.reduce((sum, order) => sum + Number(order.total_amount), 0) || 0;

  return {
    totalProducts: productsCount.count || 0,
    totalOrders: ordersCount.count || 0,
    totalUsers: usersCount.count || 0,
    totalSubscribers: subscribersCount.count || 0,
    totalRevenue,
  };
};

// Payment API
export const createRazorpayOrder = async (items: any[], currency = 'INR') => {
  const { data: { session } } = await supabase.auth.getSession();
  
  const { data, error } = await supabase.functions.invoke('create_razorpay_order', {
    body: {
      items,
      currency,
    },
    headers: session?.access_token ? {
      Authorization: `Bearer ${session.access_token}`,
    } : {},
  });

  if (error) {
    const errorMsg = await error?.context?.text?.();
    throw new Error(errorMsg || 'Failed to create Razorpay order');
  }

  return data;
};

export const verifyRazorpayPayment = async (
  razorpay_order_id: string,
  razorpay_payment_id: string,
  razorpay_signature: string
) => {
  const { data: { session } } = await supabase.auth.getSession();
  
  const { data, error } = await supabase.functions.invoke('verify_razorpay_payment', {
    body: {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
    },
    headers: session?.access_token ? {
      Authorization: `Bearer ${session.access_token}`,
    } : {},
  });

  if (error) {
    const errorMsg = await error?.context?.text?.();
    throw new Error(errorMsg || 'Failed to verify payment');
  }

  return data;
};

export const getOrderByRazorpayOrderId = async (orderId: string): Promise<Order | null> => {
  const { data, error } = await supabase
    .from('orders')
    .select('*')
    .eq('razorpay_order_id', orderId)
    .maybeSingle();

  if (error) throw error;
  return data;
};

// Category Management
export const createCategory = async (categoryData: {
  name: string;
  slug: string;
  description?: string;
  image_url?: string;
}): Promise<Category> => {
  const { data, error } = await supabase
    .from("categories")
    .insert([categoryData])
    .select()
    .single();
  
  if (error) throw error;
  return data;
};

export const updateCategory = async (
  id: string,
  categoryData: Partial<{
    name: string;
    slug: string;
    description: string;
    image_url: string;
  }>
): Promise<void> => {
  const { error } = await supabase
    .from("categories")
    .update(categoryData)
    .eq("id", id);
  
  if (error) throw error;
};

export const deleteCategory = async (id: string): Promise<void> => {
  const { error } = await supabase
    .from("categories")
    .delete()
    .eq("id", id);
  
  if (error) throw error;
};

// Blog Management
export const getBlogs = async (filters?: {
  status?: string;
  author_id?: string;
  limit?: number;
  offset?: number;
}): Promise<Blog[]> => {
  let query = supabase
    .from("blogs")
    .select("*")
    .order("published_at", { ascending: false });

  if (filters?.status) {
    query = query.eq("status", filters.status);
  }

  if (filters?.author_id) {
    query = query.eq("author_id", filters.author_id);
  }

  if (filters?.limit) {
    query = query.limit(filters.limit);
  }

  if (filters?.offset) {
    query = query.range(filters.offset, filters.offset + (filters.limit || 10) - 1);
  }

  const { data, error } = await query;

  if (error) throw error;
  return Array.isArray(data) ? data : [];
};

export const getBlogsCount = async (filters?: {
  status?: string;
  author_id?: string;
}): Promise<number> => {
  let query = supabase
    .from("blogs")
    .select("*", { count: "exact", head: true });

  if (filters?.status) {
    query = query.eq("status", filters.status);
  }

  if (filters?.author_id) {
    query = query.eq("author_id", filters.author_id);
  }

  const { count, error } = await query;

  if (error) throw error;
  return count || 0;
};

export const getBlogBySlug = async (slug: string): Promise<Blog | null> => {
  const { data, error } = await supabase
    .from("blogs")
    .select("*")
    .eq("slug", slug)
    .maybeSingle();

  if (error) throw error;
  return data;
};

export const createBlog = async (blogData: {
  title: string;
  slug: string;
  excerpt?: string;
  content: string;
  featured_image?: string;
  author_id?: string;
  status?: string;
  tags?: string[];
  meta_title?: string;
  meta_description?: string;
}): Promise<Blog> => {
  const { data, error } = await supabase
    .from("blogs")
    .insert([blogData])
    .select()
    .single();

  if (error) throw error;
  return data;
};

export const updateBlog = async (
  id: string,
  blogData: Partial<{
    title: string;
    slug: string;
    excerpt: string;
    content: string;
    featured_image: string;
    status: string;
    published_at: string;
    tags: string[];
    meta_title: string;
    meta_description: string;
  }>
): Promise<void> => {
  const { error } = await supabase
    .from("blogs")
    .update(blogData)
    .eq("id", id);

  if (error) throw error;
};

export const deleteBlog = async (id: string): Promise<void> => {
  const { error } = await supabase
    .from("blogs")
    .delete()
    .eq("id", id);

  if (error) throw error;
};

export const incrementBlogViews = async (id: string): Promise<void> => {
  const { error } = await supabase.rpc("increment_blog_views", {
    blog_id: id,
  });

  if (error) throw error;
};
