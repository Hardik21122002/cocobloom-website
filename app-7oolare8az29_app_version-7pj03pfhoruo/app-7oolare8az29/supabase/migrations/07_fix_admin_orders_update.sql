/*
# Fix Admin Orders Update Permission

## Purpose
This migration fixes the issue where admins cannot update order status.
The previous migration only allowed admins to SELECT (view) orders,
but not UPDATE them.

## Changes
1. Add UPDATE policy for admin users on orders table
2. Allow admins to update order status and related fields

## Security
- Only admin users can update orders
- Regular users still cannot update orders
- Service role retains full access

## Notes
- This fixes the bug where order status changes don't persist
- Admins can now update: status, completed_at, updated_at
*/

-- Drop existing admin view policy and recreate with better name
DROP POLICY IF EXISTS "Admins can view all orders" ON public.orders;

CREATE POLICY "Admins can view all orders"
  ON public.orders FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE profiles.id = auth.uid()
      AND profiles.role = 'admin'::user_role
    )
  );

-- Add UPDATE policy for admins
CREATE POLICY "Admins can update all orders"
  ON public.orders FOR UPDATE
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE profiles.id = auth.uid()
      AND profiles.role = 'admin'::user_role
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE profiles.id = auth.uid()
      AND profiles.role = 'admin'::user_role
    )
  );

-- Success message
DO $$
BEGIN
  RAISE NOTICE 'Admin orders update permission fixed!';
  RAISE NOTICE 'Admins can now update order status';
END $$;
