# Quick Supabase Setup - 5 Minutes ⚡

## Step 1: Get Your Supabase Credentials (2 minutes)

1. Go to https://supabase.com and sign in
2. Create a new project (or use existing one)
3. Go to **Settings** → **API**
4. Copy these two values:
   - **Project URL** (e.g., `https://xxxxx.supabase.co`)
   - **anon public** key (long JWT token)

---

## Step 2: Test Your Connection (1 minute)

1. Open `verify-supabase.html` in your browser
2. Paste your URL and Key
3. Click "Test Connection"
4. If it says "Database Not Set Up" - that's OK! Continue to Step 3

---

## Step 3: Set Up Database (2 minutes)

### Quick Method - Copy & Paste SQL:

1. Go to your Supabase Dashboard
2. Click **SQL Editor** (left sidebar)
3. Click **New query**
4. Copy and paste each file below, one at a time, and click **Run**:

```
📁 Run these files IN ORDER:

1. supabase/migrations/01_create_categories.sql
2. supabase/migrations/02_create_products.sql  
3. supabase/migrations/03_create_hero_slides.sql
4. supabase/migrations/04_add_demo_data.sql ⭐ (adds sample products)
5. supabase/migrations/05_create_orders.sql
6. supabase/migrations/06_create_profiles.sql
7. supabase/migrations/07_create_site_settings.sql
8. supabase/migrations/08_add_site_settings_data.sql ⭐ (adds site name)
9. supabase/migrations/09_create_newsletter.sql
```

**Pro Tip:** You can copy all files into one query and run them together!

---

## Step 4: Update Your Website

1. Open `.env` file in your project root
2. Update these two lines:

```env
VITE_SUPABASE_URL=YOUR_PROJECT_URL_HERE
VITE_SUPABASE_ANON_KEY=YOUR_ANON_KEY_HERE
```

3. Save the file
4. Restart your development server

---

## Step 5: Verify It Works ✅

1. Open your website
2. You should see:
   - ✅ Products loading on homepage
   - ✅ Hero carousel working
   - ✅ Categories showing
3. Try registering a new account
4. Try adding products to cart

---

## Make Yourself Admin 👑

1. Register an account on your website
2. Go to Supabase → **Table Editor** → **profiles**
3. Find your user record
4. Change `role` from `user` to `admin`
5. Save
6. Now visit `/admin` on your website - you're an admin! 🎉

---

## Need Help?

- **Connection issues?** Use `verify-supabase.html` to test
- **Tables not created?** Make sure you ran all SQL files in order
- **Products not showing?** Check if migration `04_add_demo_data.sql` ran successfully
- **Can't log in?** Make sure migration `06_create_profiles.sql` ran successfully

---

## What You Get Out of the Box 📦

- ✅ 12 sample coconut products
- ✅ 3 hero carousel slides
- ✅ 6 customer testimonials
- ✅ Product categories (Beverages, Oils, Snacks, Beauty, Gifts)
- ✅ User authentication system
- ✅ Shopping cart functionality
- ✅ Order management
- ✅ Admin panel
- ✅ Dynamic site settings

---

## Optional: Set Up Payments 💳

To enable Razorpay payments:

1. Sign up at https://razorpay.com
2. Get your API keys (Settings → API Keys)
3. Add to Supabase:
   - Go to **Settings** → **Vault**
   - Add secret: `RAZORPAY_KEY_ID`
   - Add secret: `RAZORPAY_KEY_SECRET`

---

**That's it! Your e-commerce website is now connected to your Supabase database! 🎉**

For detailed instructions, see `SUPABASE_SETUP_GUIDE.md`
