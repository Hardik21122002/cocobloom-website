# 🔧 Troubleshooting Guide - Razorpay Integration

## Common Issues and Solutions

### Issue 1: "Checkout Failed" Error When Clicking "Proceed to Checkout"

**Symptoms:**
- Click "Proceed to Checkout" button
- See error toast: "Checkout Failed"
- Payment modal doesn't open

**Most Common Cause:** Razorpay API keys not configured

**Solution:**

1. **Check Browser Console**
   - Open browser Developer Tools (F12)
   - Go to Console tab
   - Look for error messages

2. **If you see: "Please replace placeholder Razorpay keys"**
   
   This means you need to add your actual Razorpay API keys:
   
   **Step 1: Get Razorpay Keys**
   - Go to https://razorpay.com/
   - Sign up or login
   - Go to Settings → API Keys
   - Click "Generate Test Keys"
   - Copy both:
     - Key ID (starts with `rzp_test_`)
     - Key Secret (keep private!)
   
   **Step 2: Update Keys in Supabase**
   - Go to your Supabase Dashboard
   - Navigate to Edge Functions
   - Find environment variables/secrets
   - Update:
     - `RAZORPAY_KEY_ID` = Your actual Key ID
     - `RAZORPAY_KEY_SECRET` = Your actual Key Secret
   
   **Step 3: Test Again**
   - Refresh your website
   - Add items to cart
   - Click "Proceed to Checkout"
   - Payment modal should now open

---

### Issue 2: "Razorpay script not loaded" Error

**Symptoms:**
- Error message: "Razorpay script not loaded. Please refresh the page and try again."

**Cause:** Razorpay checkout script didn't load properly

**Solution:**
1. Refresh the page (Ctrl+R or Cmd+R)
2. Check your internet connection
3. Check if the script is blocked by ad blocker
4. Verify `index.html` has the Razorpay script:
   ```html
   <script src="https://checkout.razorpay.com/v1/checkout.js"></script>
   ```

---

### Issue 3: "Login Required" Error

**Symptoms:**
- Redirected to login page when clicking checkout

**Cause:** User not logged in

**Solution:**
1. Create an account or login
2. Return to cart
3. Try checkout again

---

### Issue 4: Payment Modal Opens But Payment Fails

**Symptoms:**
- Razorpay modal opens successfully
- Enter test card details
- Payment fails or shows error

**Possible Causes:**

**A. Using Wrong Test Card**
- ✅ Use: 4111 1111 1111 1111 (Success)
- ❌ Don't use: 4111 1111 1111 1234 (Failure - for testing failures)

**B. Invalid Card Details**
- CVV: Use any 3 digits (e.g., 123)
- Expiry: Use any future date (e.g., 12/25)
- Name: Use any name

**C. Test Mode Not Enabled**
- Make sure you're using test keys (rzp_test_)
- Not live keys (rzp_live_)

---

### Issue 5: Payment Verification Failed

**Symptoms:**
- Payment completes in Razorpay modal
- See error: "Payment Verification Failed"

**Cause:** Signature verification issue

**Solution:**
1. Check that `RAZORPAY_KEY_SECRET` is correct
2. Verify Edge Function logs in Supabase
3. Contact support if issue persists

---

### Issue 6: Order Not Showing After Payment

**Symptoms:**
- Payment successful
- Order not visible in Orders page

**Possible Causes:**

**A. Not Logged In**
- Make sure you're logged in with the same account

**B. Database Issue**
- Check Supabase database
- Look for order in `orders` table

**C. RLS Policy Issue**
- Verify Row Level Security policies allow user to see their orders

---

## Debugging Steps

### Step 1: Check Browser Console
1. Open Developer Tools (F12)
2. Go to Console tab
3. Look for error messages in red
4. Common errors:
   - "Razorpay credentials not configured"
   - "Please replace placeholder Razorpay keys"
   - "Razorpay script not loaded"
   - "Unauthorized"

### Step 2: Check Network Tab
1. Open Developer Tools (F12)
2. Go to Network tab
3. Click "Proceed to Checkout"
4. Look for failed requests (red)
5. Click on failed request to see error details

### Step 3: Check Supabase Logs
1. Go to Supabase Dashboard
2. Navigate to Edge Functions
3. Find `create_razorpay_order` function
4. Check logs for errors
5. Look for:
   - "Razorpay Key ID: NOT SET"
   - "Razorpay API error"
   - "Database error"

### Step 4: Verify Configuration
- [ ] Razorpay account created
- [ ] API keys generated
- [ ] Keys added to Supabase Edge Functions
- [ ] Keys are NOT placeholder values
- [ ] Using test keys (rzp_test_) for testing
- [ ] User is logged in
- [ ] Cart has items
- [ ] Internet connection is stable

---

## Error Messages Explained

### "Razorpay credentials not configured in Edge Functions"
**Meaning:** Environment variables not set in Supabase
**Fix:** Add RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET in Supabase

### "Please replace placeholder Razorpay keys with actual keys"
**Meaning:** Still using placeholder values
**Fix:** Get real keys from Razorpay Dashboard and update in Supabase

### "Razorpay script not loaded"
**Meaning:** Razorpay checkout.js didn't load
**Fix:** Refresh page, check internet, disable ad blocker

### "Invalid items array"
**Meaning:** Cart data is corrupted
**Fix:** Clear cart and add items again

### "Unauthorized"
**Meaning:** Not logged in or session expired
**Fix:** Login again

### "Razorpay API error"
**Meaning:** Razorpay rejected the request
**Fix:** Check API keys are correct and valid

---

## Testing Checklist

Before testing payment flow:

- [ ] Razorpay account created
- [ ] Test API keys obtained (rzp_test_)
- [ ] Keys added to Supabase Edge Functions
- [ ] Website refreshed after adding keys
- [ ] User account created and logged in
- [ ] Products added to cart
- [ ] Browser console open to see logs
- [ ] Using correct test card: 4111 1111 1111 1111

---

## Quick Test Flow

1. **Login**
   - Go to /login
   - Login with test account

2. **Add to Cart**
   - Go to /products
   - Click "Add to Cart" on any product

3. **View Cart**
   - Click cart icon in header
   - Verify items are shown

4. **Checkout**
   - Click "Proceed to Checkout"
   - Watch browser console for logs

5. **Expected Console Logs:**
   ```
   Starting checkout process...
   Creating Razorpay order with items: [...]
   Razorpay order created: {...}
   Opening Razorpay modal...
   ```

6. **Payment Modal**
   - Modal should open
   - Select "Card" payment method
   - Enter test card: 4111 1111 1111 1111
   - CVV: 123
   - Expiry: 12/25
   - Click "Pay"

7. **Success**
   - See "Payment Successful!" toast
   - Redirected to success page
   - Order visible in Orders page

---

## Still Having Issues?

### Check These Files:

1. **index.html** - Razorpay script should be present
2. **src/pages/Cart.tsx** - Checkout logic
3. **src/db/api.ts** - API functions
4. **supabase/functions/create_razorpay_order/index.ts** - Order creation
5. **supabase/functions/verify_razorpay_payment/index.ts** - Payment verification

### Get Help:

**Razorpay Support:**
- Email: support@razorpay.com
- Phone: +91-80-6890-6890
- Docs: https://razorpay.com/docs/

**Common Razorpay Issues:**
- https://razorpay.com/docs/payments/payments/test-card-details/
- https://razorpay.com/docs/api/errors/

---

## Environment Variables Reference

Required in Supabase Edge Functions:

```
RAZORPAY_KEY_ID=rzp_test_xxxxxxxxxx
RAZORPAY_KEY_SECRET=xxxxxxxxxxxxxxxxxx
SUPABASE_URL=https://xxx.supabase.co
SUPABASE_SERVICE_ROLE_KEY=xxxxxxxxxx
```

**How to Update:**
1. Go to Supabase Dashboard
2. Project Settings → Edge Functions
3. Find Secrets/Environment Variables
4. Update values
5. Redeploy functions (if needed)

---

## Success Indicators

You'll know everything is working when:

✅ No errors in browser console
✅ "Starting checkout process..." log appears
✅ "Razorpay order created" log appears
✅ Payment modal opens
✅ Test card payment succeeds
✅ "Payment Successful!" toast appears
✅ Redirected to success page
✅ Order appears in Orders page
✅ Cart is cleared

---

## Need More Help?

1. Check browser console for specific error messages
2. Check Supabase Edge Function logs
3. Verify all environment variables are set correctly
4. Try with a fresh browser session (incognito mode)
5. Clear browser cache and cookies
6. Test with different browser

**Remember:** The most common issue is not having actual Razorpay API keys configured. Make sure to replace the placeholder keys with real keys from your Razorpay Dashboard!
