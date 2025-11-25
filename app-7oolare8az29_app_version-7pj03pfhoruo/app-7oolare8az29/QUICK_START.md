# 🚀 Quick Start Guide - Razorpay Payment Integration

## ✅ Integration Complete!

Your Thenga Coco website now accepts payments through Razorpay with support for:
- 💳 Credit/Debit Cards
- 📱 UPI (Google Pay, PhonePe, Paytm, etc.)
- 🏦 Netbanking
- 👛 Wallets (Paytm, Mobikwik, etc.)

All prices are in Indian Rupees (₹).

---

## 🔑 Setup in 3 Steps

### Step 1: Get Razorpay Account
1. Go to https://razorpay.com/
2. Sign up for free
3. Verify your email and phone

### Step 2: Get API Keys
1. Login to Razorpay Dashboard
2. Go to **Settings** → **API Keys**
3. Click **Generate Test Keys**
4. Copy both keys:
   - **Key ID** (starts with `rzp_test_`)
   - **Key Secret** (keep private!)

### Step 3: Add Keys to Website
Update these environment variables in your Supabase Edge Functions:
- `RAZORPAY_KEY_ID` = Your Key ID
- `RAZORPAY_KEY_SECRET` = Your Key Secret

---

## 🧪 Test Your Payment

### Use Test Cards
1. Add products to cart
2. Click "Proceed to Checkout"
3. Use this test card:
   - **Card Number:** 4111 1111 1111 1111
   - **CVV:** Any 3 digits
   - **Expiry:** Any future date
   - **Name:** Any name

### Or Test UPI
- **UPI ID:** success@razorpay

---

## 📚 Full Documentation

- **Setup Guide:** See `RAZORPAY_SETUP.md` for detailed instructions
- **Technical Details:** See `RAZORPAY_INTEGRATION_SUMMARY.md` for implementation details

---

## 🆘 Need Help?

**Razorpay Support:**
- Email: support@razorpay.com
- Phone: +91-80-6890-6890
- Docs: https://razorpay.com/docs/

---

## ✨ What's Working

✅ Cart checkout with Razorpay
✅ Multiple payment methods (Cards, UPI, Netbanking, Wallets)
✅ Payment verification
✅ Order tracking
✅ Admin order management
✅ INR currency formatting
✅ Secure payment processing

---

**Ready to accept payments!** Just add your Razorpay API keys and start testing! 🎉
