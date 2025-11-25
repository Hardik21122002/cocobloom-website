# 🚀 Connect Your Supabase Account - Complete Guide

## 📋 What You'll Need
- A Supabase account (free tier works perfectly!)
- 5-10 minutes of your time
- Your project files (you already have these!)

---

## 🎯 Overview

This guide will help you:
1. ✅ Create/use your Supabase project
2. ✅ Get your API credentials
3. ✅ Set up the database with all tables and sample data
4. ✅ Connect your website to your database
5. ✅ Test everything works

---

## 📝 Step-by-Step Instructions

### STEP 1: Create Your Supabase Project

1. **Go to Supabase**
   - Visit: https://supabase.com
   - Click "Start your project" or "Sign In"
   - Sign in with GitHub, Google, or Email

2. **Create New Project** (or use existing)
   - Click "New Project" button
   - Fill in:
     - **Name**: `nariyelwala` (or any name you like)
     - **Database Password**: Create a strong password
       - ⚠️ **IMPORTANT**: Save this password somewhere safe!
     - **Region**: Choose closest to your location
       - India users: Choose "Mumbai (ap-south-1)"
       - US users: Choose "US East" or "US West"
   - Click "Create new project"
   - ⏱️ Wait 2-3 minutes while Supabase sets up your project

---

### STEP 2: Get Your API Credentials

1. **Navigate to Settings**
   - In your Supabase project dashboard
   - Click the ⚙️ **Settings** icon (bottom left sidebar)

2. **Go to API Settings**
   - Click **API** in the settings menu

3. **Copy Your Credentials**
   - You'll see two important values:
   
   **A) Project URL**
   ```
   Example: https://abcdefghijklmnop.supabase.co
   ```
   - Click the copy icon next to "Project URL"
   - Paste it somewhere temporarily (notepad, etc.)
   
   **B) anon public Key**
   ```
   Example: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFiY2RlZmdoaWprbG1ub3AiLCJyb2xlIjoiYW5vbiIsImlhdCI6MTYyMzQ1Njc4OSwiZXhwIjoxOTM5MDMyNzg5fQ.example_token_here
   ```
   - Scroll down to find "anon public"
   - Click the copy icon
   - Paste it somewhere temporarily

---

### STEP 3: Test Your Connection (Optional but Recommended)

1. **Open the Connection Tester**
   - In your project folder, find `verify-supabase.html`
   - Double-click to open it in your browser
   - Or right-click → Open with → Your browser

2. **Enter Your Credentials**
   - Paste your **Project URL** in the first field
   - Paste your **anon public key** in the second field
   - Click "Test Connection"

3. **Expected Result**
   - ✅ If you see "Connection Successful, But Database Not Set Up"
     - **Perfect!** Your credentials work. Continue to Step 4.
   - ❌ If you see "Connection Failed"
     - Double-check your credentials
     - Make sure you copied them completely
     - Try copying them again from Supabase

---

### STEP 4: Set Up Your Database

You have **TWO OPTIONS**. Choose the one you prefer:

#### 🎯 OPTION A: Quick Setup (Recommended - One File)

1. **Open SQL Editor**
   - In your Supabase dashboard
   - Click **SQL Editor** in the left sidebar
   - Click **New query** button

2. **Run the Complete Setup**
   - In your project folder, open: `supabase/COMPLETE_DATABASE_SETUP.sql`
   - Copy the ENTIRE file content (Ctrl+A, then Ctrl+C)
   - Paste it into the SQL Editor
   - Click the **RUN** button (or press Ctrl+Enter)
   - ⏱️ Wait 5-10 seconds
   - You should see "Success. No rows returned"

3. **Verify Tables Were Created**
   - Click **Table Editor** in the left sidebar
   - You should see these tables:
     - ✅ categories
     - ✅ products
     - ✅ hero_slides
     - ✅ testimonials
     - ✅ orders
     - ✅ order_items
     - ✅ profiles
     - ✅ site_settings
     - ✅ newsletter_subscribers

#### 🎯 OPTION B: Step-by-Step Setup (More Control)

Run each file separately in SQL Editor:

1. `supabase/migrations/02_add_admin_tables.sql` - Creates main tables
2. `supabase/migrations/04_add_demo_data.sql` - Adds sample products
3. `supabase/migrations/05_add_payment_support.sql` - Adds payment tables
4. `supabase/migrations/06_switch_to_razorpay.sql` - Configures Razorpay
5. `supabase/migrations/08_add_site_settings_data.sql` - Adds site settings

For each file:
- Open it in a text editor
- Copy all content
- Paste in SQL Editor
- Click RUN
- Wait for success message
- Move to next file

---

### STEP 5: Update Your Website Configuration

1. **Open Your .env File**
   - In your project root folder
   - Find the file named `.env`
   - Open it with any text editor (Notepad, VS Code, etc.)

2. **Update These Two Lines**
   
   Find these lines:
   ```env
   VITE_SUPABASE_URL=https://tsszcazqqoafjszptcye.supabase.co
   VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
   ```
   
   Replace with YOUR credentials:
   ```env
   VITE_SUPABASE_URL=YOUR_PROJECT_URL_HERE
   VITE_SUPABASE_ANON_KEY=YOUR_ANON_KEY_HERE
   ```

3. **Save the File**
   - Press Ctrl+S (or Cmd+S on Mac)
   - Close the editor

---

### STEP 6: Restart Your Website

1. **Stop the Development Server**
   - If your website is running, press `Ctrl+C` in the terminal

2. **Start It Again**
   ```bash
   npm run dev
   ```
   - Or whatever command you use to start your site

3. **Open Your Website**
   - Usually at: http://localhost:5173
   - Or whatever URL your terminal shows

---

### STEP 7: Verify Everything Works ✅

1. **Check Homepage**
   - ✅ You should see products loading
   - ✅ Hero carousel should be working
   - ✅ Categories should be visible

2. **Test User Registration**
   - Click "Sign Up" or "Register"
   - Create a new account
   - You should be able to register successfully

3. **Test Shopping Cart**
   - Add a product to cart
   - Go to cart page
   - Items should be saved

4. **Check Admin Panel** (Next step)

---

### STEP 8: Make Yourself Admin 👑

1. **Register Your Account**
   - If you haven't already, register on your website
   - Use your real email

2. **Find Your User ID**
   - Go to Supabase Dashboard
   - Click **Table Editor** → **profiles**
   - Find your email in the list
   - Note your user ID (first column)

3. **Change Your Role**
   - In the same row, find the `role` column
   - Click on it (it probably says "user")
   - Change it to: `admin`
   - Press Enter to save

4. **Access Admin Panel**
   - Go to your website
   - Navigate to: `/admin`
   - You should now see the admin dashboard! 🎉

---

## 🎉 Success! What You Have Now

Your website is now fully connected to YOUR Supabase database with:

- ✅ **12 Sample Products** (coconut water, oils, snacks, beauty products, gifts)
- ✅ **3 Hero Slides** for homepage carousel
- ✅ **6 Customer Testimonials**
- ✅ **5 Product Categories**
- ✅ **User Authentication** (register, login, profiles)
- ✅ **Shopping Cart** (add, remove, update quantities)
- ✅ **Order Management** (place orders, track history)
- ✅ **Admin Panel** (manage products, orders, settings)
- ✅ **Dynamic Site Settings** (change site name, contact info)
- ✅ **Newsletter System** (collect email subscribers)

---

## 🛠️ Customize Your Website

Now that everything is set up, you can:

### 1. Change Site Name
- Go to `/admin/settings`
- Update "Website Name" to your brand name
- Update contact information
- Add social media links

### 2. Add Your Products
- Go to `/admin/products`
- Click "Add New Product"
- Upload images, set prices, write descriptions
- You can also edit or delete the sample products

### 3. Customize Hero Slides
- Go to `/admin/hero-slides`
- Edit existing slides or add new ones
- Upload your own images
- Change text and call-to-action buttons

### 4. Manage Orders
- Go to `/admin/orders`
- View all customer orders
- Update order status
- Track payments

---

## 💳 Optional: Set Up Payment Gateway

To accept real payments with Razorpay:

### 1. Create Razorpay Account
- Go to: https://razorpay.com
- Sign up for an account
- Complete KYC verification (for live mode)

### 2. Get API Keys
- Go to Settings → API Keys
- Generate Test Keys (for testing)
- Generate Live Keys (for production)

### 3. Add Keys to Supabase
- In Supabase Dashboard
- Go to **Settings** → **Vault**
- Click "New secret"
- Add these two secrets:
  - Name: `RAZORPAY_KEY_ID`, Value: Your Key ID
  - Name: `RAZORPAY_KEY_SECRET`, Value: Your Key Secret

### 4. Deploy Edge Functions
You'll need Supabase CLI for this. Contact me if you need help!

---

## 🐛 Troubleshooting

### Problem: "Failed to fetch products"
**Solution:**
- Check if `.env` file has correct credentials
- Verify database tables were created (check Table Editor)
- Make sure you restarted the development server

### Problem: "Can't register/login"
**Solution:**
- Check if `profiles` table exists
- Go to Supabase → Authentication → Providers
- Make sure "Email" provider is enabled

### Problem: "Products not showing"
**Solution:**
- Check if migration `04_add_demo_data.sql` ran successfully
- Go to Table Editor → products
- Verify there are products in the table

### Problem: "Admin panel shows 403 error"
**Solution:**
- Make sure you changed your role to `admin` in the profiles table
- Log out and log back in
- Clear browser cache

### Problem: "Images not loading"
**Solution:**
- The demo data uses external image URLs
- They should work automatically
- If not, you can upload your own images in the admin panel

---

## 📚 Additional Resources

- **Supabase Documentation**: https://supabase.com/docs
- **Razorpay Documentation**: https://razorpay.com/docs
- **React Documentation**: https://react.dev

---

## 🆘 Need More Help?

If you're stuck:

1. **Check the logs**
   - Browser Console (F12 → Console tab)
   - Supabase Logs (Dashboard → Logs)

2. **Verify each step**
   - Use `verify-supabase.html` to test connection
   - Check Table Editor to see if tables exist
   - Check if products are in the database

3. **Common Issues**
   - Wrong credentials → Copy them again carefully
   - Tables not created → Run SQL migrations again
   - Server not restarted → Stop and start dev server

---

## ✨ You're All Set!

Your Nariyelwala.com e-commerce website is now:
- ✅ Connected to YOUR Supabase database
- ✅ Loaded with sample data
- ✅ Ready to accept orders
- ✅ Fully customizable through admin panel

**Next Steps:**
1. Customize your products
2. Update site settings
3. Add your branding
4. Set up payment gateway
5. Launch your store! 🚀

---

**Happy Selling! 🥥🛒**
