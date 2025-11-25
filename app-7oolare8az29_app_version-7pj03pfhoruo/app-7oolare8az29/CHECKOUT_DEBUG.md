# 🐛 Checkout Flow Debug Guide

## What to Check When Checkout Doesn't Work

### 1. Open Browser Console
**How:** Press F12 (Windows/Linux) or Cmd+Option+I (Mac)

**What to Look For:**
- Red error messages
- Console logs starting with "Starting checkout process..."

---

### 2. Most Common Issue: API Keys Not Set

**Error Message You'll See:**
```
Checkout Failed
Please replace placeholder Razorpay keys with actual keys from https://razorpay.com/
```

**What This Means:**
Your Razorpay API keys are still set to placeholder values.

**How to Fix:**

#### Step 1: Get Your Razorpay Keys
1. Go to https://razorpay.com/
2. Sign up (it's free!)
3. Login to Dashboard
4. Click on **Settings** (gear icon)
5. Click on **API Keys**
6. Click **Generate Test Keys** button
7. You'll see two keys:
   - **Key ID** (looks like: `rzp_test_ABC123xyz`)
   - **Key Secret** (looks like: `abcdef123456789`)
8. **Copy both keys** (you'll need them in next step)

#### Step 2: Add Keys to Your Website
You need to update the environment variables in Supabase Edge Functions:

**Option A: Via Supabase Dashboard**
1. Go to https://supabase.com/dashboard
2. Select your project
3. Go to **Edge Functions** in left sidebar
4. Look for **Secrets** or **Environment Variables** section
5. Find these two variables:
   - `RAZORPAY_KEY_ID`
   - `RAZORPAY_KEY_SECRET`
6. Click **Edit** on each one
7. Replace the placeholder values with your actual keys from Step 1
8. Click **Save**

**Option B: Via Supabase CLI** (if you have it installed)
```bash
supabase secrets set RAZORPAY_KEY_ID=rzp_test_YOUR_KEY_ID
supabase secrets set RAZORPAY_KEY_SECRET=YOUR_KEY_SECRET
```

#### Step 3: Test Again
1. **Refresh your website** (important!)
2. Login to your account
3. Add items to cart
4. Click "Proceed to Checkout"
5. Payment modal should now open! 🎉

---

### 3. Other Possible Issues

#### Issue: "Login Required"
**Solution:** You need to login first
1. Click "Login" in header
2. Login with your account
3. Go back to cart
4. Try checkout again

#### Issue: "Cart is Empty"
**Solution:** Add items to cart first
1. Go to Products page
2. Click "Add to Cart" on any product
3. Go to Cart
4. Try checkout again

#### Issue: "Razorpay script not loaded"
**Solution:** Refresh the page
1. Press Ctrl+R (Windows/Linux) or Cmd+R (Mac)
2. Try checkout again
3. If still not working, check your internet connection

---

### 4. Testing the Payment

Once the Razorpay modal opens, use these test details:

**Test Card (Success):**
- Card Number: `4111 1111 1111 1111`
- CVV: `123` (any 3 digits)
- Expiry: `12/25` (any future date)
- Name: `Test User` (any name)

**Test UPI (Success):**
- UPI ID: `success@razorpay`

---

### 5. What Should Happen (Step by Step)

1. ✅ Click "Proceed to Checkout"
2. ✅ See loading spinner on button
3. ✅ Razorpay payment modal opens
4. ✅ Select payment method (Card/UPI/Netbanking)
5. ✅ Enter payment details
6. ✅ Click "Pay"
7. ✅ See "Payment Successful!" message
8. ✅ Redirected to success page
9. ✅ Cart is cleared
10. ✅ Order appears in Orders page

---

### 6. Console Logs You Should See

When everything is working correctly, you'll see these logs in browser console:

```
Starting checkout process...
Creating Razorpay order with items: [...]
Razorpay Key ID: rzp_test_...
Razorpay order created: {orderId: "...", amount: ..., ...}
Opening Razorpay modal...
```

After payment:
```
Payment completed: {razorpay_order_id: "...", razorpay_payment_id: "...", ...}
```

---

### 7. Quick Checklist

Before clicking "Proceed to Checkout", verify:

- [ ] I have a Razorpay account
- [ ] I have generated test API keys
- [ ] I have added the keys to Supabase Edge Functions
- [ ] I have refreshed the website after adding keys
- [ ] I am logged in to the website
- [ ] I have items in my cart
- [ ] My internet connection is working
- [ ] I have opened browser console (F12) to see logs

---

### 8. Still Not Working?

**Check the exact error message in console:**

| Error Message | Solution |
|--------------|----------|
| "Please replace placeholder Razorpay keys" | Add actual keys from Razorpay Dashboard |
| "Razorpay credentials not configured" | Add keys to Supabase Edge Functions |
| "Razorpay script not loaded" | Refresh page, check internet |
| "Login Required" | Login first |
| "Cart is Empty" | Add items to cart |
| "Unauthorized" | Login again (session expired) |
| "Invalid items array" | Clear cart and add items again |

---

### 9. Video Tutorial (Conceptual Steps)

**Getting Razorpay Keys:**
1. Visit razorpay.com
2. Click "Sign Up" (top right)
3. Fill in your details
4. Verify email and phone
5. Login to Dashboard
6. Settings → API Keys
7. Generate Test Keys
8. Copy both keys

**Adding Keys to Supabase:**
1. Visit supabase.com/dashboard
2. Select your project
3. Edge Functions → Secrets
4. Edit RAZORPAY_KEY_ID
5. Paste your Key ID
6. Edit RAZORPAY_KEY_SECRET
7. Paste your Key Secret
8. Save changes

**Testing Payment:**
1. Refresh website
2. Login
3. Add product to cart
4. Go to cart
5. Click "Proceed to Checkout"
6. Modal opens
7. Select "Card"
8. Enter: 4111 1111 1111 1111
9. CVV: 123
10. Expiry: 12/25
11. Click "Pay"
12. Success! 🎉

---

### 10. Contact Support

If you've tried everything and it's still not working:

**Razorpay Support:**
- Email: support@razorpay.com
- Phone: +91-80-6890-6890
- Live Chat: Available in Razorpay Dashboard

**What to Include:**
- Error message from browser console
- Screenshot of the error
- Steps you've already tried
- Your Razorpay Key ID (NOT the secret!)

---

## Summary

**The #1 reason checkout doesn't work:**
❌ Razorpay API keys are not configured

**The #1 solution:**
✅ Get keys from Razorpay Dashboard and add them to Supabase Edge Functions

**Remember:** You MUST use actual keys from Razorpay. The placeholder keys won't work!

---

**Need detailed troubleshooting?** See `TROUBLESHOOTING.md`

**Need setup instructions?** See `QUICK_START.md`
