# Dynamic Content Management Guide

This document lists all the dynamic values that can be updated from the Admin Panel's Settings section.

## 📋 Overview

All contact information, social media links, and site settings are now **fully dynamic** and can be updated through the Admin Panel without touching any code.

## 🎯 Dynamic Values Available

### 1. Contact Information (`contact_info` setting)

These values appear across multiple pages:

- **Email**: `contact_info.email`
  - Used in: Header, Footer, Contact page, FAQ page, Privacy page, Returns page
  - Default: `info@cocobloom.com`

- **Phone**: `contact_info.phone`
  - Used in: Header, Footer, Contact page
  - Default: `+91 98765 43210`

- **Address**: `contact_info.address`
  - Used in: Footer, Contact page
  - Default: `Coconut Grove Estate, Kochi, Kerala 682001, India`

### 2. Social Media Links (`social_media` setting)

These links appear in the Footer:

- **Facebook**: `social_media.facebook`
  - Default: `https://facebook.com`

- **Instagram**: `social_media.instagram`
  - Default: `https://instagram.com`

- **Twitter**: `social_media.twitter`
  - Default: `https://twitter.com`

### 3. FAQ Contact Email

- **FAQ Email**: Loaded from `contact_info.email`
  - Used in: FAQ page "Still have questions?" section
  - Automatically updates when you change the contact email

## 📍 Where These Values Appear

### Header (Desktop & Mobile)
- Top bar: Phone number and email (clickable links)
- Mobile menu: Phone and email in contact section

### Footer
- Contact section: Phone, email, and address
- Social media icons with links

### Contact Page
- Contact information card with phone, email, and address
- All values are clickable (tel: and mailto: links)

### FAQ Page
- "Still have questions?" section shows contact email

### Privacy Policy Page
- "Contact Us" section shows email address

### Returns & Refunds Page
- "Step 1: Contact Us" shows email address

## 🔧 How to Update Values

1. **Login as Admin**
   - Go to `/login`
   - Use admin credentials

2. **Navigate to Settings**
   - Click "Admin Panel" in the header
   - Click "Settings" tab

3. **Update Contact Information**
   - Find the "Contact Information" setting
   - Click "Edit"
   - Update email, phone, or address
   - Click "Save"

4. **Update Social Media Links**
   - Find the "Social Media Links" setting
   - Click "Edit"
   - Update Facebook, Instagram, or Twitter URLs
   - Click "Save"

5. **Changes Take Effect Immediately**
   - No need to refresh
   - All pages will show updated values
   - Users will see changes on their next page load

## ✅ Benefits

- **No Code Changes Required**: Update all contact info from one place
- **Consistent Across Site**: One change updates all pages
- **Real-time Updates**: Changes reflect immediately
- **User-Friendly**: Simple admin interface
- **Safe**: No risk of breaking code

## 🎨 Default Values

All pages have sensible default values that display if the database settings are not yet configured:

```javascript
// Default contact info
{
  email: "info@cocobloom.com",
  phone: "+91 98765 43210",
  address: "Coconut Grove Estate, Kochi, Kerala 682001, India"
}

// Default social media
{
  facebook: "https://facebook.com",
  instagram: "https://instagram.com",
  twitter: "https://twitter.com"
}
```

## 📝 Technical Notes

- All values are loaded from the `site_settings` table
- Settings are cached in component state for performance
- Fallback to defaults if database is unavailable
- All external links open in new tabs
- Phone and email are clickable (tel: and mailto: protocols)

## 🚀 Future Enhancements

Consider adding these to the admin panel:

- Business hours
- Multiple office locations
- Additional social media platforms (LinkedIn, YouTube, etc.)
- WhatsApp business number
- Live chat widget settings
- Custom footer text/copyright
- Newsletter subscription settings

---

**Last Updated**: November 2025
**Version**: 1.0
