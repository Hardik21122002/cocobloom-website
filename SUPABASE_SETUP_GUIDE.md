# Supabase Setup Guide for Nariyelwala.com

## Overview
This guide will help you connect your own Supabase account to the Nariyelwala.com e-commerce website and set up all the necessary database tables and data.

## Prerequisites
- A Supabase account (sign up at https://supabase.com if you don't have one)
- Access to your Supabase project dashboard

---

## Step 1: Get Your Supabase Credentials

### 1.1 Create a New Supabase Project
1. Go to https://supabase.com and sign in
2. Click "New Project"
3. Fill in the details:
   - **Name**: Nariyelwala (or any name you prefer)
   - **Database Password**: Choose a strong password (save it securely!)
   - **Region**: Choose the closest region to your users
4. Click "Create new project"
5. Wait 2-3 minutes for the project to be provisioned

### 1.2 Get Your API Credentials
1. Once your project is ready, go to **Settings** (gear icon in the left sidebar)
2. Click on **API** in the settings menu
3. You'll see two important values:
   - **Project URL** (looks like: `https://xxxxxxxxxxxxx.supabase.co`)
   - **anon public** key (a long JWT token)
4. Copy both of these values - you'll need them in the next step

---

## Step 2: Update Your Website Configuration

### 2.1 Update the .env File
Open the `.env` file in the root directory of your project and update these two lines:

```env
VITE_SUPABASE_URL=YOUR_PROJECT_URL_HERE
VITE_SUPABASE_ANON_KEY=YOUR_ANON_KEY_HERE
```

**Example:**
```env
VITE_LOGIN_TYPE=gmail
VITE_APP_ID=app-7oolare8az29
VITE_SUPABASE_URL=https://abcdefghijklmnop.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFiY2RlZmdoaWprbG1ub3AiLCJyb2xlIjoiYW5vbiIsImlhdCI6MTYyMzQ1Njc4OSwiZXhwIjoxOTM5MDMyNzg5fQ.example_token_here
```

---

## Step 3: Set Up the Database

You have **two options** to set up your database:

### Option A: Using Supabase SQL Editor (Recommended - Easiest)

1. Go to your Supabase project dashboard
2. Click on **SQL Editor** in the left sidebar
3. Click **New query**
4. Copy and paste the contents of each migration file in order:

   **Run these SQL files in order:**
   
   #### 3.1 Create Categories Table
   ```
   File: supabase/migrations/01_create_categories.sql
   ```
   - Copy the entire content of this file
   - Paste it into the SQL Editor
   - Click "Run" button
   - Wait for success message

   #### 3.2 Create Products Table
   ```
   File: supabase/migrations/02_create_products.sql
   ```
   - Copy the entire content of this file
   - Paste it into the SQL Editor
   - Click "Run"

   #### 3.3 Create Hero Slides Table
   ```
   File: supabase/migrations/03_create_hero_slides.sql
   ```
   - Copy and run this file

   #### 3.4 Add Demo Data
   ```
   File: supabase/migrations/04_add_demo_data.sql
   ```
   - This adds 12 sample products, hero slides, and testimonials
   - Copy and run this file

   #### 3.5 Create Orders Tables
   ```
   File: supabase/migrations/05_create_orders.sql
   ```
   - Creates orders and order_items tables
   - Copy and run this file

   #### 3.6 Create Profiles Table
   ```
   File: supabase/migrations/06_create_profiles.sql
   ```
   - Creates user profiles table
   - Copy and run this file

   #### 3.7 Create Site Settings Table
   ```
   File: supabase/migrations/07_create_site_settings.sql
   ```
   - Creates site settings table for dynamic configuration
   - Copy and run this file

   #### 3.8 Add Site Settings Data
   ```
   File: supabase/migrations/08_add_site_settings_data.sql
   ```
   - Adds default site settings (site name, contact info, social media)
   - Copy and run this file

   #### 3.9 Create Newsletter Table
   ```
   File: supabase/migrations/09_create_newsletter.sql
   ```
   - Creates newsletter subscribers table
   - Copy and run this file

5. After running all migrations, verify the tables were created:
   - Click on **Table Editor** in the left sidebar
   - You should see all these tables:
     - categories
     - products
     - hero_slides
     - testimonials
     - orders
     - order_items
     - profiles
     - site_settings
     - newsletter_subscribers

### Option B: Using Supabase CLI (Advanced)

If you have the Supabase CLI installed:

```bash
# Login to Supabase
supabase login

# Link your project
supabase link --project-ref YOUR_PROJECT_REF

# Push migrations
supabase db push
```

---

## Step 4: Configure Authentication

### 4.1 Enable Email Authentication
1. Go to **Authentication** in the left sidebar
2. Click on **Providers**
3. Make sure **Email** is enabled
4. Configure email templates if desired

### 4.2 Enable Google OAuth (Optional)
1. In **Authentication** > **Providers**
2. Find **Google** and click to configure
3. Follow the instructions to set up Google OAuth
4. Add your Google Client ID and Secret

---

## Step 5: Set Up Payment Gateway (Razorpay)

### 5.1 Get Razorpay Credentials
1. Sign up at https://razorpay.com
2. Go to Settings > API Keys
3. Generate API keys (you'll get Key ID and Key Secret)

### 5.2 Add Razorpay Keys to Supabase
1. In Supabase, go to **Settings** > **Vault**
2. Click **New secret**
3. Add these secrets:
   - Name: `RAZORPAY_KEY_ID`, Value: Your Razorpay Key ID
   - Name: `RAZORPAY_KEY_SECRET`, Value: Your Razorpay Key Secret

### 5.3 Deploy Payment Edge Function
The payment processing is handled by a Supabase Edge Function. You'll need to deploy it:

```bash
# Using Supabase CLI
supabase functions deploy create-razorpay-order
supabase functions deploy verify-razorpay-payment
```

Or contact me to help you deploy these functions.

---

## Step 6: Verify Everything Works

### 6.1 Test Database Connection
1. Start your development server
2. Open the website in your browser
3. Check if products are loading on the homepage
4. Check if the hero carousel is working

### 6.2 Test Authentication
1. Try to register a new account
2. Try to log in
3. Check if your profile is created in the `profiles` table

### 6.3 Test Shopping Cart
1. Add products to cart
2. Go to checkout
3. Fill in shipping information
4. Test payment (use Razorpay test mode)

---

## Step 7: Create Admin Account

### 7.1 Register Your Admin Account
1. Register a new account on the website
2. Note your user ID

### 7.2 Make Yourself Admin
1. Go to Supabase **Table Editor**
2. Open the `profiles` table
3. Find your user record
4. Change the `role` field from `user` to `admin`
5. Save the changes

### 7.3 Access Admin Panel
1. Log in to your account
2. Go to `/admin` route
3. You should now see the admin dashboard

---

## Troubleshooting

### Issue: "Failed to fetch products"
- **Solution**: Check if your Supabase URL and anon key are correct in `.env`
- Verify that all migration files were run successfully
- Check Supabase logs for errors

### Issue: "Authentication failed"
- **Solution**: Make sure Email authentication is enabled in Supabase
- Check if the `profiles` table exists and has proper RLS policies

### Issue: "Payment failed"
- **Solution**: Verify Razorpay credentials are correct
- Make sure Edge Functions are deployed
- Check if you're using test mode keys for testing

### Issue: Tables not showing data
- **Solution**: Make sure you ran migration file `04_add_demo_data.sql`
- Check table permissions and RLS policies

---

## Database Schema Overview

### Core Tables
- **categories**: Product categories (Beverages, Oils, Snacks, Beauty, Gifts)
- **products**: All coconut products with prices, images, descriptions
- **hero_slides**: Homepage carousel slides
- **testimonials**: Customer reviews and ratings

### E-commerce Tables
- **orders**: Customer orders with shipping and payment info
- **order_items**: Individual items in each order
- **profiles**: User profiles with roles (user/admin)

### Configuration Tables
- **site_settings**: Dynamic site configuration (site name, contact info, social media)
- **newsletter_subscribers**: Email newsletter subscribers

---

## Next Steps

After completing the setup:

1. **Customize Products**: Go to Admin Panel > Products to add/edit products
2. **Update Site Settings**: Go to Admin Panel > Settings to update site name, contact info
3. **Customize Design**: Edit the color scheme in `src/index.css`
4. **Add Your Logo**: Replace the 🌴 emoji in the header with your logo
5. **Configure Email Templates**: Set up transactional emails in Supabase
6. **Set Up Domain**: Configure your custom domain in your hosting provider

---

## Support

If you encounter any issues during setup:
1. Check the Supabase logs in your project dashboard
2. Review the browser console for errors
3. Verify all environment variables are set correctly
4. Make sure all migration files were executed successfully

---

## Security Checklist

Before going live:
- [ ] Change all default passwords
- [ ] Use production Razorpay keys (not test keys)
- [ ] Enable RLS policies on all tables
- [ ] Set up proper CORS policies
- [ ] Configure rate limiting
- [ ] Set up database backups
- [ ] Enable 2FA on your Supabase account
- [ ] Review and test all security policies

---

**Congratulations!** Your Nariyelwala.com e-commerce website is now connected to your Supabase account and ready to use! 🎉
