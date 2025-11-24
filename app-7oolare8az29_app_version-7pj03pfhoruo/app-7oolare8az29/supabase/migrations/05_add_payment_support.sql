/*
# Add Payment Support with Stripe for India

## Purpose
This migration adds payment functionality using Stripe for India market:
- Orders table to track purchases
- Update products to use INR currency
- Add payment-related fields and indexes
- Configure RLS policies for secure payment processing

## Tables Modified/Created
1. `orders` - New table for order management
2. `products` - Update prices to INR (multiply by 83)

## Security
- RLS enabled on orders table
- Users can view their own orders
- Service role can manage all orders (for Edge Functions)
- Admin users can view all orders

## Notes
- Currency is set to INR (Indian Rupees)
- Prices converted from USD to INR (1 USD ≈ 83 INR)
- Order status: pending, completed, cancelled, refunded
*/

-- Create order status enum
CREATE TYPE order_status AS ENUM ('pending', 'completed', 'cancelled', 'refunded');

-- Create orders table
CREATE TABLE IF NOT EXISTS public.orders (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  items jsonb NOT NULL,
  total_amount numeric(12,2) NOT NULL,
  currency text NOT NULL DEFAULT 'inr',
  status order_status NOT NULL DEFAULT 'pending'::order_status,
  stripe_session_id text UNIQUE,
  stripe_payment_intent_id text,
  customer_email text,
  customer_name text,
  customer_phone text,
  shipping_address jsonb,
  completed_at timestamptz,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create indexes for faster lookups
CREATE INDEX idx_orders_user_id ON public.orders(user_id);
CREATE INDEX idx_orders_stripe_session_id ON public.orders(stripe_session_id);
CREATE INDEX idx_orders_status ON public.orders(status);
CREATE INDEX idx_orders_created_at ON public.orders(created_at DESC);

-- Enable RLS on orders table
ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;

-- Users can view their own orders
CREATE POLICY "Users can view own orders"
  ON public.orders FOR SELECT
  USING (auth.uid() = user_id);

-- Service role can manage all orders (for Edge Functions)
CREATE POLICY "Service role can manage orders"
  ON public.orders FOR ALL
  USING (auth.jwt()->>'role' = 'service_role');

-- Admin users can view all orders
CREATE POLICY "Admins can view all orders"
  ON public.orders FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE profiles.id = auth.uid()
      AND profiles.role = 'admin'
    )
  );

-- Update product prices from USD to INR (multiply by 83)
UPDATE products SET price = price * 83 WHERE price > 0;

-- Add currency column to products if not exists
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns 
    WHERE table_name = 'products' AND column_name = 'currency'
  ) THEN
    ALTER TABLE products ADD COLUMN currency text DEFAULT 'inr';
  END IF;
END $$;

-- Update all products to use INR currency
UPDATE products SET currency = 'inr';

-- Create function to update order updated_at timestamp
CREATE OR REPLACE FUNCTION update_orders_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create trigger for orders updated_at
DROP TRIGGER IF EXISTS orders_updated_at ON public.orders;
CREATE TRIGGER orders_updated_at
  BEFORE UPDATE ON public.orders
  FOR EACH ROW
  EXECUTE FUNCTION update_orders_updated_at();

-- Success message
DO $$
BEGIN
  RAISE NOTICE 'Payment support added successfully!';
  RAISE NOTICE 'Orders table created with RLS policies';
  RAISE NOTICE 'Product prices converted to INR (₹)';
  RAISE NOTICE 'Currency set to INR for India market';
END $$;
