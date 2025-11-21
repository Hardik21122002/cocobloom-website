# 🧪 Admin Panel Testing Guide

## Quick Start Testing

### 1. Open Browser Console
**IMPORTANT:** Always have the browser console open when testing!

- **Windows/Linux:** Press `F12`
- **Mac:** Press `Cmd + Option + I`
- **Or:** Right-click → Inspect → Console tab

### 2. Login as Admin
- Go to `/login`
- Use your admin credentials
- First registered user is automatically admin

### 3. Navigate to Admin Panel
- Go to `/admin`
- You should see the admin dashboard

---

## 🎯 Test Each Section

### A. Orders Management (`/admin`)

**Test 1: View Orders**
1. Click on "Orders" tab
2. Check if orders list loads
3. ✅ Should see all orders
4. ❌ If error, check console for details

**Test 2: Update Order Status**
1. Find an order with "pending" status
2. Click the status dropdown
3. Select "completed"
4. ✅ Should see success message
5. ✅ Status should update immediately
6. ❌ If error, check console for details

**Test 3: Cancel Order**
1. Find an order with "pending" status
2. Click the status dropdown
3. Select "cancelled"
4. ✅ Should see success message
5. ✅ Status should update immediately
6. ❌ If error, check console for details

**Console Check:**
- No red errors = ✅ Working
- Red errors = ❌ Check error message

---

### B. Hero Slides Management

**Test 1: View Slides**
1. Click on "Hero Slides" tab
2. Check if slides list loads
3. ✅ Should see all slides
4. ❌ If error, check console for details

**Test 2: Create New Slide**
1. Click "Add Hero Slide" button
2. Fill in all fields:
   - Title: "Test Slide"
   - Subtitle: "Test Description"
   - Image URL: (paste any image URL)
   - CTA Text: "Learn More"
   - CTA Link: "/products"
   - Order Index: 1
   - Active: checked
3. Click "Create Hero Slide"
4. ✅ Should see success message
5. ✅ New slide should appear in list
6. ❌ If error, check console for details

**Test 3: Edit Slide**
1. Click edit icon on any slide
2. Change the title
3. Click "Update Hero Slide"
4. ✅ Should see success message
5. ✅ Title should update in list
6. ❌ If error, check console for details

**Test 4: Delete Slide**
1. Click delete icon on test slide
2. Confirm deletion
3. ✅ Should see success message
4. ✅ Slide should disappear from list
5. ❌ If error, check console for details

**Test 5: Upload Image**
1. Click "Add Hero Slide"
2. Click "Choose File" button
3. Select an image (< 1MB)
4. Fill other fields
5. Click "Create Hero Slide"
6. ✅ Should upload and create slide
7. ❌ If error, check console for details

---

### C. Testimonials Management

**Test 1: View Testimonials**
1. Click on "Testimonials" tab
2. Check if testimonials list loads
3. ✅ Should see all testimonials
4. ❌ If error, check console for details

**Test 2: Create Testimonial**
1. Click "Add Testimonial" button
2. Fill in fields:
   - Name: "John Doe"
   - Role: "Customer"
   - Content: "Great products!"
   - Rating: 5
   - Avatar URL: (optional)
   - Active: checked
3. Click "Create Testimonial"
4. ✅ Should see success message
5. ✅ New testimonial should appear
6. ❌ If error, check console for details

**Test 3: Edit Testimonial**
1. Click edit icon
2. Change the name
3. Click "Update Testimonial"
4. ✅ Should see success message
5. ✅ Name should update
6. ❌ If error, check console for details

**Test 4: Delete Testimonial**
1. Click delete icon
2. Confirm deletion
3. ✅ Should see success message
4. ✅ Testimonial should disappear
5. ❌ If error, check console for details

---

### D. Products Management

**Test 1: View Products**
1. Click on "Products" tab
2. Check if products list loads
3. ✅ Should see all products
4. ❌ If error, check console for details

**Test 2: Create Product**
1. Click "Add Product" button
2. Fill in fields:
   - Name: "Test Product"
   - Slug: "test-product"
   - Description: "Test description"
   - Price: 29.99
   - Stock: 100
   - Size: "500ml"
   - Category: "Oils"
   - Featured: checked
   - Active: checked
3. Click "Create Product"
4. ✅ Should see success message
5. ✅ New product should appear
6. ❌ If error, check console for details

**Test 3: Edit Product**
1. Click edit icon
2. Change the price to 39.99
3. Click "Update Product"
4. ✅ Should see success message
5. ✅ Price should update
6. ❌ If error, check console for details

**Test 4: Delete Product**
1. Click delete icon on test product
2. Confirm deletion
3. ✅ Should see success message
4. ✅ Product should disappear
5. ❌ If error, check console for details

**Test 5: Upload Product Image**
1. Click "Add Product"
2. Click "Choose File"
3. Select image (< 1MB)
4. Fill other fields
5. Click "Create Product"
6. ✅ Should upload and create
7. ❌ If error, check console for details

---

### E. Users Management

**Test 1: View Users**
1. Click on "Users" tab
2. Check if users list loads
3. ✅ Should see all users
4. ❌ If error, check console for details

**Test 2: Change User Role**
1. Find a user with "user" role
2. Click the role dropdown
3. Select "admin"
4. ✅ Should see success message
5. ✅ Role should update
6. ❌ If error, check console for details

**Test 3: Change Back to User**
1. Find the same user
2. Click the role dropdown
3. Select "user"
4. ✅ Should see success message
5. ✅ Role should update back
6. ❌ If error, check console for details

---

### F. Newsletter Management

**Test 1: View Subscribers**
1. Click on "Newsletter" tab
2. Check if subscribers list loads
3. ✅ Should see all subscribers
4. ❌ If error, check console for details

**Test 2: Delete Subscriber**
1. Click delete icon on any subscriber
2. Confirm deletion
3. ✅ Should see success message
4. ✅ Subscriber should disappear
5. ❌ If error, check console for details

**Test 3: Export Subscribers**
1. Click "Export CSV" button
2. ✅ Should download CSV file
3. ✅ Open file to verify data
4. ❌ If error, check console for details

---

### G. Settings Management

**Test 1: Update Contact Info**
1. Click on "Settings" tab
2. Change phone number
3. Click "Save Contact Information"
4. ✅ Should see success message
5. ✅ Refresh page to verify
6. ❌ If error, check console for details

**Test 2: Update Social Media**
1. Change Facebook URL
2. Click "Save Social Media Links"
3. ✅ Should see success message
4. ✅ Refresh page to verify
5. ❌ If error, check console for details

**Test 3: Update Business Hours**
1. Change Monday hours
2. Click "Save Business Hours"
3. ✅ Should see success message
4. ✅ Refresh page to verify
5. ❌ If error, check console for details

---

## 🔍 Common Error Messages

### "Permission denied"
**Cause:** Not logged in as admin
**Solution:** 
1. Logout
2. Login with admin account
3. First registered user is admin

### "Unique constraint violation"
**Cause:** Duplicate slug or key
**Solution:** 
1. Use different slug
2. Slugs must be unique

### "Failed to upload image"
**Cause:** Image too large or wrong format
**Solution:** 
1. Use image < 1MB
2. Use JPG, PNG, or WebP format
3. Remove Chinese characters from filename

### "Network error"
**Cause:** Supabase connection issue
**Solution:** 
1. Check internet connection
2. Verify `.env` file exists
3. Check Supabase credentials

### "Invalid input"
**Cause:** Wrong data format
**Solution:** 
1. Check all required fields
2. Verify price is a number
3. Verify stock is a number

---

## 📊 Testing Checklist

Use this checklist to track your testing:

### Orders
- [ ] View orders list
- [ ] Update to completed
- [ ] Update to cancelled
- [ ] No console errors

### Hero Slides
- [ ] View slides list
- [ ] Create new slide
- [ ] Edit slide
- [ ] Delete slide
- [ ] Upload image
- [ ] No console errors

### Testimonials
- [ ] View testimonials list
- [ ] Create testimonial
- [ ] Edit testimonial
- [ ] Delete testimonial
- [ ] No console errors

### Products
- [ ] View products list
- [ ] Create product
- [ ] Edit product
- [ ] Delete product
- [ ] Upload image
- [ ] No console errors

### Users
- [ ] View users list
- [ ] Change to admin
- [ ] Change to user
- [ ] No console errors

### Newsletter
- [ ] View subscribers
- [ ] Delete subscriber
- [ ] Export CSV
- [ ] No console errors

### Settings
- [ ] Update contact info
- [ ] Update social media
- [ ] Update business hours
- [ ] No console errors

---

## 🎯 Success Criteria

**All tests pass if:**
- ✅ No red errors in console
- ✅ Success messages appear
- ✅ Data updates immediately
- ✅ Changes persist after refresh

**Test failed if:**
- ❌ Red errors in console
- ❌ No success message
- ❌ Data doesn't update
- ❌ Changes don't persist

---

## 📞 Reporting Issues

**If you find an issue:**

1. **Note the exact steps:**
   - What you clicked
   - What you entered
   - What happened

2. **Copy console error:**
   - Open console (F12)
   - Copy the red error message
   - Include full error text

3. **Include details:**
   - Which section (Orders, Products, etc.)
   - What operation (Create, Update, Delete)
   - Expected vs actual result

4. **Screenshot:**
   - Take screenshot of error
   - Include console output
   - Show the form/page

---

## 🚀 Quick Test (5 minutes)

**Fastest way to verify everything works:**

1. **Open Console** (F12)
2. **Login as Admin**
3. **Go to Admin Panel**
4. **Test One Operation in Each Section:**
   - Orders: Change one status
   - Hero Slides: Edit one slide
   - Testimonials: Edit one testimonial
   - Products: Edit one product
   - Users: View users list
   - Newsletter: View subscribers
   - Settings: Update one field

5. **Check Console:**
   - No red errors = ✅ All working
   - Red errors = ❌ Note which section

---

## ✨ Tips for Testing

1. **Always have console open**
   - Errors show immediately
   - Easier to debug

2. **Test one thing at a time**
   - Easier to identify issues
   - Clear cause and effect

3. **Refresh after changes**
   - Verify data persists
   - Confirm updates saved

4. **Use test data**
   - Don't delete real data
   - Create test items first

5. **Take notes**
   - Track what works
   - Document errors
   - Note patterns

---

**Happy Testing! 🎉**

If all tests pass, your admin panel is working perfectly!

If you encounter errors, check the console and refer to the error messages guide above.

---

**Last Updated:** November 20, 2025
