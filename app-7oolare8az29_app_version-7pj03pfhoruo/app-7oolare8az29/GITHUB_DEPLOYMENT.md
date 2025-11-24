# 🚀 Quick GitHub Deployment Guide

## Step 1: Prepare Your GitHub Repository

### Create a New Repository on GitHub

1. Go to [GitHub](https://github.com)
2. Click the **"+"** icon in the top right
3. Select **"New repository"**
4. Fill in the details:
   - **Repository name**: `organic-products-ecommerce` (or your preferred name)
   - **Description**: "Modern e-commerce platform for organic products"
   - **Visibility**: Choose Public or Private
   - **DO NOT** initialize with README, .gitignore, or license (we already have these)
5. Click **"Create repository"**

## Step 2: Push Your Code to GitHub

### Initialize Git and Push

Open your terminal in the project directory and run:

```bash
# Navigate to your project directory
cd /workspace/app-7oolare8az29

# Initialize git (if not already initialized)
git init

# Add all files
git add .

# Commit your changes
git commit -m "Initial commit: Organic products e-commerce platform with Indian Rupee currency"

# Add your GitHub repository as remote
# Replace YOUR_USERNAME and YOUR_REPO_NAME with your actual values
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git

# Push to GitHub
git branch -M main
git push -u origin main
```

### Example:
If your GitHub username is `johndoe` and repository name is `organic-shop`:
```bash
git remote add origin https://github.com/johndoe/organic-shop.git
```

## Step 3: Deploy to Vercel (Recommended)

### Why Vercel?
- ✅ Free tier available
- ✅ Automatic deployments from GitHub
- ✅ Easy environment variable management
- ✅ Fast global CDN
- ✅ Perfect for React/Vite apps

### Deployment Steps:

1. **Go to Vercel:**
   - Visit [vercel.com](https://vercel.com)
   - Click **"Sign Up"** or **"Log In"**
   - Choose **"Continue with GitHub"**

2. **Import Your Repository:**
   - Click **"Add New..."** → **"Project"**
   - Find your repository in the list
   - Click **"Import"**

3. **Configure Project:**
   - **Framework Preset**: Vite (should auto-detect)
   - **Root Directory**: `./` (leave as default)
   - **Build Command**: `npm run build` (should auto-detect)
   - **Output Directory**: `dist` (should auto-detect)

4. **Add Environment Variables:**
   Click **"Environment Variables"** and add these:

   ```
   VITE_SUPABASE_URL = your_supabase_url_here
   VITE_SUPABASE_ANON_KEY = your_supabase_anon_key_here
   VITE_APP_ID = your_app_id_here
   VITE_API_ENV = production
   ```

   **Where to find these values:**
   - Check your `.env` file in the project
   - Or get them from your Supabase dashboard

5. **Deploy:**
   - Click **"Deploy"**
   - Wait 2-3 minutes for the build to complete
   - Your site will be live! 🎉

6. **Get Your URL:**
   - Vercel will provide a URL like: `https://your-project.vercel.app`
   - You can also add a custom domain later

## Step 4: Set Up Automatic Deployments

Once connected, Vercel will automatically:
- ✅ Deploy every push to `main` branch
- ✅ Create preview deployments for pull requests
- ✅ Show build logs and errors

## Alternative: Deploy to Netlify

### Steps:

1. **Go to Netlify:**
   - Visit [netlify.com](https://netlify.com)
   - Sign up/login with GitHub

2. **Import Repository:**
   - Click **"Add new site"** → **"Import an existing project"**
   - Choose **"GitHub"**
   - Select your repository

3. **Configure Build:**
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`

4. **Add Environment Variables:**
   - Go to **Site settings** → **Environment variables**
   - Add the same variables as Vercel

5. **Deploy:**
   - Click **"Deploy site"**
   - Your site will be live!

## Step 5: Verify Deployment

### Test These Features:

1. **Homepage:**
   - [ ] Hero carousel loads
   - [ ] Products display
   - [ ] All links work

2. **Products Page:**
   - [ ] Products load
   - [ ] Prices show ₹ symbol
   - [ ] Add to cart works

3. **Cart:**
   - [ ] Cart displays items
   - [ ] Prices show ₹ symbol
   - [ ] Checkout button works

4. **Authentication:**
   - [ ] Sign up works
   - [ ] Login works
   - [ ] Google SSO works (if configured)

5. **Admin Panel:**
   - [ ] Admin login works
   - [ ] Dashboard displays
   - [ ] All management features work

## Troubleshooting

### Issue: Build Failed

**Check:**
- Environment variables are set correctly
- All values are copied exactly (no extra spaces)
- Supabase URL and keys are valid

**Solution:**
- Check build logs in Vercel/Netlify dashboard
- Verify `.env` values match your Supabase project

### Issue: White Screen After Deployment

**Check:**
- Browser console for errors (F12)
- Network tab for failed API calls

**Solution:**
- Verify environment variables are set
- Check Supabase connection
- Clear browser cache and hard refresh (Ctrl+Shift+R)

### Issue: Currency Still Shows $

**Solution:**
- Clear browser cache
- Hard refresh (Ctrl+Shift+R)
- Verify latest code is deployed

### Issue: API Calls Failing

**Check:**
- Supabase URL and keys are correct
- CORS settings in Supabase
- RLS policies are enabled

**Solution:**
- Go to Supabase Dashboard → Settings → API
- Verify URL and keys match your environment variables
- Check Supabase logs for errors

## Need Help?

### Resources:
- **Vercel Docs**: [vercel.com/docs](https://vercel.com/docs)
- **Netlify Docs**: [docs.netlify.com](https://docs.netlify.com)
- **Supabase Docs**: [supabase.com/docs](https://supabase.com/docs)

### Common Commands:

```bash
# Check git status
git status

# View remote repository
git remote -v

# Pull latest changes
git pull origin main

# Push new changes
git add .
git commit -m "Your commit message"
git push origin main
```

## 🎉 Success!

Your organic products e-commerce platform is now live on the internet!

**Next Steps:**
1. Share your URL with others
2. Test all features thoroughly
3. Add custom domain (optional)
4. Monitor analytics in Vercel/Netlify dashboard
5. Set up Stripe for real payments (update STRIPE_SECRET_KEY in Supabase)

---

**Note:** This application is production-ready with all features tested and working correctly. The currency is set to Indian Rupee (₹) and can be changed in `src/lib/currency.ts` if needed.
