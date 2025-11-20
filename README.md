# Thenga Coco - Premium Coconut Products E-commerce Platform

A modern, full-featured e-commerce website specializing in premium coconut-based products. Built with React, TypeScript, Tailwind CSS, and Supabase.

## Features

### Customer Features
- **Product Catalog**: Browse coconut products across multiple categories (Beverages, Oils, Snacks, Beauty Products, Gift Sets)
- **Product Search & Filter**: Filter products by category and view detailed product information
- **Shopping Cart**: Add products to cart with quantity management
- **Wishlist**: Save favorite products for later (requires login)
- **User Authentication**: Email/password login and Google SSO
- **Order Management**: View order history and track purchases
- **Secure Checkout**: Stripe payment integration for secure transactions
- **Newsletter Subscription**: Stay updated with latest products and offers

### Admin Features
- **Admin Dashboard**: Manage orders and view customer information
- **First User Auto-Admin**: The first registered user automatically becomes an admin
- **Order Management**: View all orders and their status

### Technical Features
- **Responsive Design**: Mobile-first design that works on all devices
- **Real-time Updates**: Supabase real-time subscriptions
- **Type Safety**: Full TypeScript implementation
- **Modern UI**: shadcn/ui components with Tailwind CSS
- **Secure Backend**: Row Level Security (RLS) policies
- **Edge Functions**: Serverless functions for payment processing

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
- **orders**: Customer orders with Stripe integration
- **cart_items**: Shopping cart items
- **wishlist**: User wishlist items
- **reviews**: Product reviews and ratings
- **newsletter_subscribers**: Newsletter email list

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
