# Admin Panel Guide

## Accessing the Admin Panel

1. **Login as Admin**: Navigate to `/login` and sign in with an admin account
2. **Access Admin Dashboard**: Go to `/admin` (only accessible to users with admin role)
3. **Non-admin users** will be automatically redirected to the home page

## Creating Your First Admin Account

Since there are no admin accounts by default, you need to create one manually in the database:

1. Register a new account through the website
2. Go to your Supabase dashboard
3. Navigate to Table Editor → profiles
4. Find your user record
5. Change the `role` field from `user` to `admin`
6. Save the changes
7. Log out and log back in to access the admin panel

## Admin Dashboard Features

### Dashboard Tab
- **Statistics Overview**: View total products, orders, users, and revenue
- **Quick Actions**: Fast access to common tasks

### Products Management
- **Add Product**: Click "Add Product" button
  - Enter product name (slug auto-generates)
  - Add description, price, stock, and size
  - Upload product image (max 1MB)
  - Set category
  - Toggle featured status
  - Set active/inactive
- **Edit Product**: Click pencil icon on any product
- **Delete Product**: Click trash icon (requires confirmation)
- **View Products**: See all products with images, prices, and stock levels

### Orders Management
- **View All Orders**: See complete order history
- **Update Order Status**: Change status from dropdown (pending, completed, cancelled, refunded)
- **Customer Information**: View customer name and email
- **Order Details**: See order date and total amount

### Users Management
- **View All Users**: See all registered users
- **Change User Role**: Promote users to admin or demote to regular user
- **User Information**: View email, phone, and registration date

### Hero Slides Management
- **Add Hero Slide**: Create carousel slides for homepage
  - Enter title and subtitle
  - Upload hero image (recommended: 1920x1080px)
  - Add CTA button text and link
  - Set order index (lower numbers appear first)
  - Toggle active status
- **Edit/Delete Slides**: Manage existing slides
- **Slide Preview**: See thumbnail of each slide

### Testimonials Management
- **Add Testimonial**: Create customer reviews
  - Enter customer name and role
  - Write testimonial content
  - Set rating (1-5 stars)
  - Add avatar initials (2 letters)
  - Toggle active status
- **Edit/Delete Testimonials**: Manage existing reviews
- **Rating Display**: See star ratings at a glance

### Newsletter Management
- **View Subscribers**: See all newsletter subscribers
- **Export to CSV**: Download subscriber list
- **Delete Subscribers**: Remove subscribers from list

### Site Settings
- **Contact Information**:
  - Update phone number
  - Update email address
  - Update physical address
- **Social Media Links**:
  - Facebook, Instagram, Twitter, YouTube URLs
- **Business Hours**:
  - Monday-Friday hours
  - Saturday hours
  - Sunday hours

## Image Upload Guidelines

### Product Images
- **Bucket**: app-7oolare8az29_products
- **Recommended Size**: 800x800px
- **Max File Size**: 1MB
- **Formats**: JPG, PNG, WebP
- **Naming**: Avoid Chinese characters, use English only

### Hero Slide Images
- **Bucket**: app-7oolare8az29_hero_slides
- **Recommended Size**: 1920x1080px (Full HD)
- **Max File Size**: 1MB
- **Formats**: JPG, PNG, WebP
- **Naming**: Avoid Chinese characters, use English only

## Best Practices

### Products
1. Always add high-quality product images
2. Write clear, detailed descriptions
3. Keep stock levels updated
4. Use consistent naming conventions
5. Set appropriate categories

### Hero Slides
1. Use high-resolution images
2. Keep titles short and impactful
3. Use clear call-to-action text
4. Order slides strategically (best offers first)
5. Limit to 3-5 active slides for best performance

### Testimonials
1. Use real customer feedback
2. Keep testimonials concise (2-3 sentences)
3. Include customer role/title for credibility
4. Maintain a mix of 4-5 star ratings for authenticity
5. Update regularly with fresh reviews

### Site Settings
1. Keep contact information up-to-date
2. Test all social media links
3. Update business hours for holidays
4. Use professional email addresses
5. Include complete physical address

## Troubleshooting

### Can't Access Admin Panel
- Verify your account has admin role in database
- Clear browser cache and cookies
- Try logging out and back in

### Image Upload Fails
- Check file size (must be under 1MB)
- Ensure filename has no Chinese characters
- Verify image format (JPG, PNG, WebP only)
- Check internet connection

### Changes Not Appearing
- Refresh the page
- Clear browser cache
- Check if item is set to "active"
- Verify changes were saved (look for success message)

### Order Status Won't Update
- Ensure you have admin role
- Check internet connection
- Verify order exists in database
- Try refreshing the page

## Security Notes

1. **Admin Role**: Only users with `admin` role can access the admin panel
2. **Protected Routes**: Non-admin users are automatically redirected
3. **Image Upload**: Only admins can upload images to storage buckets
4. **Data Modification**: All write operations require admin authentication
5. **Row Level Security**: Database policies enforce admin-only access

## Support

For technical issues or questions:
- Check the database schema in `supabase/migrations/`
- Review API functions in `src/db/api.ts`
- Examine component code in `src/components/admin/`
- Check browser console for error messages
