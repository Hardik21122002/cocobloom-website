# ✅ Supabase Setup Checklist

Print this out or keep it open while you set up your database!

---

## 🎯 Pre-Setup

- [ ] I have a Supabase account (or I'll create one now)
- [ ] I have my project files ready
- [ ] I have 10 minutes to complete this setup

---

## 📝 Step 1: Supabase Project

- [ ] Logged into Supabase (https://supabase.com)
- [ ] Created new project (or selected existing one)
- [ ] Project is fully provisioned (green status indicator)
- [ ] Saved my database password somewhere safe

---

## 🔑 Step 2: Get Credentials

- [ ] Went to Settings → API
- [ ] Copied my **Project URL**
- [ ] Copied my **anon public** key
- [ ] Saved both in a temporary notepad

---

## 🧪 Step 3: Test Connection (Optional)

- [ ] Opened `verify-supabase.html` in browser
- [ ] Pasted my credentials
- [ ] Clicked "Test Connection"
- [ ] Got success message (or "Database Not Set Up" - that's OK!)

---

## 🗄️ Step 4: Set Up Database

Choose ONE option:

### Option A: Quick Setup (Recommended)
- [ ] Opened Supabase SQL Editor
- [ ] Clicked "New query"
- [ ] Copied entire content of `supabase/COMPLETE_DATABASE_SETUP.sql`
- [ ] Pasted into SQL Editor
- [ ] Clicked RUN
- [ ] Got success message
- [ ] Verified tables in Table Editor

### Option B: Step-by-Step
- [ ] Ran `02_add_admin_tables.sql`
- [ ] Ran `04_add_demo_data.sql`
- [ ] Ran `05_add_payment_support.sql`
- [ ] Ran `06_switch_to_razorpay.sql`
- [ ] Ran `08_add_site_settings_data.sql`
- [ ] All migrations completed successfully

---

## ⚙️ Step 5: Update Website Config

- [ ] Opened `.env` file in project root
- [ ] Updated `VITE_SUPABASE_URL` with my Project URL
- [ ] Updated `VITE_SUPABASE_ANON_KEY` with my anon key
- [ ] Saved the file

---

## 🔄 Step 6: Restart Server

- [ ] Stopped development server (Ctrl+C)
- [ ] Started it again (`npm run dev`)
- [ ] Website opened in browser

---

## ✅ Step 7: Verify Everything

- [ ] Homepage loads without errors
- [ ] Products are showing
- [ ] Hero carousel is working
- [ ] Can click on products
- [ ] Can add products to cart
- [ ] Cart saves items

---

## 👑 Step 8: Make Myself Admin

- [ ] Registered a new account on website
- [ ] Went to Supabase Table Editor → profiles
- [ ] Found my user record
- [ ] Changed `role` from "user" to "admin"
- [ ] Saved the change
- [ ] Visited `/admin` on website
- [ ] Can see admin dashboard

---

## 🎉 Final Verification

- [ ] ✅ Products loading on homepage
- [ ] ✅ Can register new users
- [ ] ✅ Can log in
- [ ] ✅ Shopping cart works
- [ ] ✅ Admin panel accessible
- [ ] ✅ Can manage products in admin
- [ ] ✅ Can update site settings

---

## 🎊 SUCCESS!

If all boxes are checked, congratulations! Your website is now:
- ✅ Connected to YOUR Supabase database
- ✅ Loaded with 12 sample products
- ✅ Ready to accept orders
- ✅ Fully functional admin panel

---

## 📋 What I Have Now

- **Database Tables**: 9 tables created
- **Sample Products**: 12 coconut products
- **Categories**: 5 product categories
- **Hero Slides**: 3 promotional slides
- **Testimonials**: 6 customer reviews
- **Admin Access**: Full control panel
- **User System**: Registration & login working
- **Shopping Cart**: Add/remove/update items
- **Order System**: Place and track orders

---

## 🚀 Next Steps

- [ ] Customize site name in Admin → Settings
- [ ] Add my own products
- [ ] Upload my product images
- [ ] Update hero slides with my images
- [ ] Set up Razorpay for payments (optional)
- [ ] Customize colors and branding
- [ ] Add my logo
- [ ] Test complete checkout flow
- [ ] Launch my store!

---

## 💡 Quick Reference

**Admin Panel**: `/admin`
**Supabase Dashboard**: https://supabase.com/dashboard
**Test Connection**: Open `verify-supabase.html`
**Full Guide**: See `CONNECT_YOUR_SUPABASE.md`

---

**Need help?** Check `CONNECT_YOUR_SUPABASE.md` for detailed troubleshooting!
