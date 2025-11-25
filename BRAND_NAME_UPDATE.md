# Brand Name Update: Thenga Coco → Nariyelwala.com

## Summary
All instances of "Thenga Coco" and related branding have been successfully updated to "Nariyelwala.com" throughout the application.

## Files Modified

### Frontend Components
1. **src/components/admin/AdminSettings.tsx**
   - Updated default site name in state initialization
   - Updated default site name in settings map
   - Updated placeholder text in site name input field

2. **src/components/common/Header.tsx**
   - Updated mobile menu site name display

3. **src/components/home/HeroCarousel.tsx**
   - Updated default site name in state initialization

### Pages
4. **src/pages/About.tsx**
   - Updated default site name in state initialization

5. **src/pages/Login.tsx**
   - Updated login page description text

6. **src/pages/Register.tsx**
   - Updated registration success message
   - Updated registration page description text

7. **src/pages/Cart.tsx**
   - Updated Razorpay payment gateway merchant name

### Hooks
8. **src/hooks/useCart.tsx**
   - Updated localStorage cart keys from "thenga-coco-cart-*" to "nariyelwala-cart-*"

### Database Migrations
9. **supabase/migrations/04_add_demo_data.sql**
   - Updated migration header comment
   - Updated hero slide welcome message
   - Updated success notice message

10. **supabase/migrations/08_add_site_settings_data.sql**
    - Updated migration header comment
    - Updated default site_name value to "Nariyelwala.com"
    - Updated default contact_email to "info@nariyelwala.com"
    - Updated social media URLs (Facebook, Instagram, Twitter)

## Verification
 All source code files checked - no remaining "Thenga Coco" references
 All database migration files updated
 Lint check passed successfully (118 files checked, no errors)
 localStorage keys updated for cart functionality

## Notes
- Documentation files (*.md) in the root directory were intentionally not modified as per project guidelines
- The application will now display "Nariyelwala.com" consistently across all user-facing interfaces
- Existing user carts in localStorage will need to be migrated manually if needed (old key: thenga-coco-cart-*, new key: nariyelwala-cart-*)
