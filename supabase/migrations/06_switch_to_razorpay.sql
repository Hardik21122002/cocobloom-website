/*
# Switch from Stripe to Razorpay Payment Gateway

## Changes
1. Update orders table to use Razorpay fields instead of Stripe fields
2. Add razorpay_order_id, razorpay_payment_id, razorpay_signature columns
3. Remove stripe_session_id and stripe_payment_intent_id columns
4. Keep existing order structure and RLS policies

## Razorpay Fields
- razorpay_order_id: Order ID from Razorpay (used to initiate payment)
- razorpay_payment_id: Payment ID after successful payment
- razorpay_signature: Signature for payment verification

## Notes
- All prices remain in INR (perfect for Razorpay)
- Existing order status enum remains unchanged
- RLS policies remain unchanged
*/

-- Add Razorpay columns to orders table
ALTER TABLE orders 
  ADD COLUMN IF NOT EXISTS razorpay_order_id text,
  ADD COLUMN IF NOT EXISTS razorpay_payment_id text,
  ADD COLUMN IF NOT EXISTS razorpay_signature text;

-- Drop Stripe columns if they exist
ALTER TABLE orders 
  DROP COLUMN IF EXISTS stripe_session_id,
  DROP COLUMN IF EXISTS stripe_payment_intent_id;

-- Create index for faster Razorpay order lookups
CREATE INDEX IF NOT EXISTS idx_orders_razorpay_order_id ON orders(razorpay_order_id);
CREATE INDEX IF NOT EXISTS idx_orders_razorpay_payment_id ON orders(razorpay_payment_id);

-- Add comment
COMMENT ON COLUMN orders.razorpay_order_id IS 'Razorpay order ID for payment initiation';
COMMENT ON COLUMN orders.razorpay_payment_id IS 'Razorpay payment ID after successful payment';
COMMENT ON COLUMN orders.razorpay_signature IS 'Razorpay signature for payment verification';
