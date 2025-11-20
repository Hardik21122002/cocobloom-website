# Stripe Payment Integration Setup

## Overview
Your website has been configured to accept payments through Stripe with Indian Rupee (INR) currency. All product prices have been converted from USD to INR (multiplied by 83).

## Configuration Required

### 1. Get Your Stripe API Keys
1. Go to https://dashboard.stripe.com/
2. Create an account or log in
3. Navigate to **Developers** → **API keys**
4. Copy your **Secret key** (starts with `sk_test_` for test mode or `sk_live_` for live mode)
5. Copy your **Publishable key** (starts with `pk_test_` for test mode or `pk_live_` for live mode)

### 2. Configure Stripe Secret Key
The Stripe Secret Key has been configured in Supabase Edge Functions. You need to update it with your actual key:

**Important:** The STRIPE_SECRET_KEY is already registered in Supabase but needs to be updated with your actual key from the Stripe Dashboard.

### 3. Test the Payment Flow
1. Make sure you're logged in to the website
2. Add products to your cart
3. Click "Proceed to Checkout"
4. You'll be redirected to Stripe's secure checkout page
5. Use Stripe test card numbers for testing:
   - **Success:** 4242 4242 4242 4242
   - **Decline:** 4000 0000 0000 0002
   - Use any future expiry date, any 3-digit CVC, and any postal code

### 4. Payment Success Flow
After successful payment:
- User is redirected to `/payment-success?session_id={SESSION_ID}`
- Payment is verified with Stripe
- Order status is updated to "completed"
- Order details are displayed to the user

## Features Implemented

### Currency Configuration
- ✅ All prices displayed in Indian Rupees (₹)
- ✅ Product prices converted from USD to INR (×83)
- ✅ Currency field added to products table
- ✅ Stripe checkout configured for INR

### Database Schema
- ✅ Orders table created with Stripe integration fields
- ✅ Order status tracking (pending, completed, cancelled, refunded)
- ✅ Customer information storage (email, name, phone)
- ✅ Stripe session and payment intent IDs stored

### Edge Functions
- ✅ `create_stripe_checkout` - Creates Stripe checkout session
- ✅ `verify_stripe_payment` - Verifies payment and updates order status

### UI Updates
- ✅ Cart page with Stripe checkout integration
- ✅ Payment success page with order details
- ✅ All product displays show ₹ symbol
- ✅ Admin panel shows prices in INR

## Testing Checklist

- [ ] Verify Stripe API keys are configured
- [ ] Test adding products to cart
- [ ] Test checkout flow (logged in user)
- [ ] Test successful payment with test card
- [ ] Test declined payment
- [ ] Verify order appears in Orders page
- [ ] Verify order appears in Admin panel
- [ ] Test payment success page displays correctly

## Stripe Dashboard Configuration

### For India-specific settings:
1. Go to **Settings** → **Business settings**
2. Set your business location to India
3. Configure tax settings if needed
4. Set up payment methods (Cards are enabled by default)
5. Configure email receipts

### Webhook Configuration (Optional but Recommended)
For production, set up webhooks to handle payment events:
1. Go to **Developers** → **Webhooks**
2. Add endpoint: `https://tsszcazqqoafjszptcye.supabase.co/functions/v1/stripe_webhook`
3. Select events: `checkout.session.completed`, `payment_intent.succeeded`

## Support
- Stripe Documentation: https://stripe.com/docs
- Stripe India Guide: https://stripe.com/in/guides
- Test Cards: https://stripe.com/docs/testing

## Security Notes
- ✅ Stripe Secret Key stored securely in Supabase Edge Functions
- ✅ Payment processing handled server-side
- ✅ No sensitive payment data stored in database
- ✅ PCI compliance handled by Stripe
