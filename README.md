# Welcome to Your Miaoda Project
Miaoda Application Link URL
    URL:https://medo.dev/projects/app-7oolare8az29

# 🥥 Organic Products E-commerce Platform

A modern, full-featured e-commerce website specializing in premium organic products including coconuts, farms, and sustainable goods. Built with React, TypeScript, Tailwind CSS, and Supabase.

**Currency:** All prices displayed in Indian Rupee (₹)

## Features

### Customer Features
- **Product Catalog**: Browse organic products across multiple categories
- **Farm Listings**: Explore verified organic farms with detailed information
- **Product Search & Filter**: Filter products by category and view detailed information
- **Shopping Cart**: Add products to cart with quantity management
- **Wishlist**: Save favorite products for later (requires login)
- **User Authentication**: Email/password login and Google SSO
- **Order Management**: View order history and track purchases
- **Farm Reviews**: Read and write reviews for farms
- **Secure Checkout**: Stripe payment integration for secure transactions
- **Newsletter Subscription**: Stay updated with latest products and offers
- **Currency Display**: All prices shown in Indian Rupee (₹)

### Admin Features
- **Admin Dashboard**: Comprehensive dashboard with statistics and analytics
- **Product Management**: Create, edit, and delete products
- **Order Management**: View and update order status
- **User Management**: View and manage user accounts
- **Farm Management**: Manage farm listings and approvals
- **Content Management**: Update hero slides, testimonials, and site settings
- **Newsletter Management**: View and manage newsletter subscribers
- **First User Auto-Admin**: The first registered user automatically becomes an admin

### Technical Features
- **Responsive Design**: Mobile-first design that works on all devices
- **Real-time Updates**: Supabase real-time subscriptions
- **Type Safety**: Full TypeScript implementation
- **Modern UI**: shadcn/ui components with Tailwind CSS
- **Secure Backend**: Row Level Security (RLS) policies
- **Edge Functions**: Serverless functions for payment processing
- **Centralized Currency**: Single source of truth for currency formatting
- **Performance Optimized**: Fast loading with code splitting and lazy loading

## Tech Stack

- **Frontend**: React 19, TypeScript, Vite
- **Styling**: Tailwind CSS, shadcn/ui
- **Backend**: Supabase (PostgreSQL, Authentication, Edge Functions)
- **Payment**: Stripe
- **State Management**: React Context API
- **Routing**: React Router v7
- **Icons**: Lucide React

## Getting Started

### Prerequisites
- Node.js 18+ and pnpm
- Supabase account
- Stripe account (for payment processing)

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   pnpm install
   ```

3. Environment variables are already configured in `.env`:
   - `VITE_SUPABASE_URL`: Your Supabase project URL
   - `VITE_SUPABASE_ANON_KEY`: Your Supabase anonymous key
   - `VITE_APP_ID`: Application identifier
   - `VITE_LOGIN_TYPE`: Authentication type (gmail)

4. **Configure Stripe Secret Key**:
   - Go to your Supabase Dashboard
   - Navigate to Edge Functions → Secrets
   - Update `STRIPE_SECRET_KEY` with your Stripe test key (starts with `sk_test_`)

### Running the Application

```bash
pnpm run dev
```

The application will be available at the URL provided by your deployment platform.

## Database Schema

The application uses the following main tables:

- **profiles**: User profiles with role-based access control
- **categories**: Product categories
- **products**: Product catalog with pricing and inventory
- **farms**: Organic farm listings with details and certifications
- **farm_orders**: Direct farm orders
- **farm_reviews**: Farm reviews and ratings
- **orders**: Customer orders with Stripe integration
- **cart_items**: Shopping cart items
- **wishlist**: User wishlist items
- **reviews**: Product reviews and ratings
- **testimonials**: Customer testimonials
- **hero_slides**: Homepage carousel slides
- **site_settings**: Site-wide configuration
- **newsletter_subscribers**: Newsletter email list

## Currency System

The application uses a centralized currency formatting system:

**Location:** `src/lib/currency.ts`

```typescript
export const formatPrice = (price: number): string => {
  return `₹${price.toFixed(2)}`;
};
```

**Usage:** All price displays throughout the application use this function to ensure consistency.

**To change currency:**
1. Edit `src/lib/currency.ts`
2. Update the currency symbol (e.g., $ for USD, € for EUR)
3. All prices will automatically update across the entire application

## Authentication

- **Email/Password**: Standard authentication with email verification disabled
- **Google SSO**: One-click Google sign-in
- **First User Admin**: The first registered user automatically receives admin privileges
- **Role-Based Access**: Admin and user roles with appropriate permissions

## Payment Flow

1. Customer adds products to cart
2. Proceeds to checkout and enters shipping information
3. Stripe Checkout session is created via Edge Function
4. Customer completes payment on Stripe
5. Payment verification via Edge Function
6. Order status updated to "completed"

## Sample Data

The database includes 10 sample products across 5 categories:

**Beverages**
- Pure Coconut Water
- Organic Coconut Milk

**Oils**
- Virgin Coconut Oil
- Coconut Cooking Oil

**Snacks**
- Toasted Coconut Chips
- Dried Coconut Flakes

**Beauty Products**
- Coconut Hair Oil
- Coconut Body Butter

**Gift Sets**
- Coconut Essentials Gift Set
- Beauty & Wellness Bundle

To remove sample data, run:
```sql
DELETE FROM products;
DELETE FROM categories;
```

## Design System

The application uses a monochromatic color scheme based on coconut brown:

- **Primary Color**: Coconut Brown (#8B6F47 / HSL 30 30% 41%)
- **Secondary Color**: Fresh Green (#7CB342 / HSL 95 45% 48%)
- **Background**: Clean White with subtle muted tones
- **Typography**: Modern sans-serif with clear hierarchy
- **Components**: Rounded corners (8-12px) with soft shadows

## Project Structure

```
src/
 components/
   ├── auth/          # Authentication components
   ├── common/        # Shared components (Header, Footer)
   ├── product/       # Product-related components
   └── ui/            # shadcn/ui components
 contexts/          # React contexts (Auth)
 db/                # Database client and API functions
 hooks/             # Custom hooks (useCart)
 pages/             # Page components
 types/             # TypeScript type definitions
 routes.tsx         # Route configuration

supabase/
 functions/         # Edge Functions
   ├── create_stripe_checkout/
   └── verify_stripe_payment/
 migrations/        # Database migrations
```

## API Functions

All database operations are encapsulated in `src/db/api.ts`:

- **Products**: getProducts, getProductBySlug, createProduct, updateProduct
- **Categories**: getCategories, createCategory
- **Cart**: getCartItems, addToCart, updateCartItem, removeFromCart
- **Wishlist**: getWishlistItems, addToWishlist, removeFromWishlist
- **Orders**: getOrders, getAllOrders, createOrder, updateOrderStatus
- **Reviews**: getProductReviews, createReview
- **Newsletter**: subscribeToNewsletter
- **Profiles**: getProfile, getAllProfiles, updateProfile

## Security

- Row Level Security (RLS) enabled on all tables
- Admin-only access for sensitive operations
- Secure payment processing via Stripe
- Environment variables for sensitive keys
- CORS headers configured for Edge Functions

## Deployment

The application is designed to be deployed on modern hosting platforms that support:
- Node.js/Vite applications
- Environment variables
- Supabase integration

## Troubleshooting

### Admin Settings Not Updating

**Issue:** Contact information or other settings don't save.

**Solution:**
- Verify you're logged in as admin (first registered user is auto-admin)
- Check browser console (F12) for error details
- Ensure Supabase environment variables are set correctly
- See `ADMIN_FUNCTIONALITY_FIX.md` for detailed fix information

### Currency Shows $ Instead of ₹

**Solution:**
- Clear browser cache
- Hard refresh: Ctrl+Shift+R (Windows) or Cmd+Shift+R (Mac)
- Verify latest code is deployed

### Build Errors

**Solution:**
- Run `npm run lint` to check for errors
- Verify all environment variables are set
- Check Supabase connection

### Payment Issues

**Solution:**
- Verify Stripe keys are set in Supabase Edge Function secrets
- Check Stripe dashboard for webhook configuration
- Ensure test mode is enabled for testing

### For More Help

- **Testing Guide**: See `TESTING_GUIDE.md` for comprehensive testing instructions
- **Deployment Guide**: See `GITHUB_DEPLOYMENT.md` for deployment steps
- **Admin Fix Details**: See `ADMIN_FUNCTIONALITY_FIX.md` for recent fixes

## Contributing

This is a production-ready e-commerce platform. When adding new features:

1. Follow the existing code structure
2. Maintain TypeScript type safety
3. Use shadcn/ui components for consistency
4. Update database migrations for schema changes
5. Test payment flows thoroughly

## License

2025 Thenga Coco

## Support

For issues or questions:
- Email: support@thengacoco.com
- Phone: +1 (555) 123-4567

---

Built with ❤️ using React, TypeScript, and Supabase
