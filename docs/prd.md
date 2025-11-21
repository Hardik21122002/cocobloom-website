# CocoKrishna - Premium Coconut Farm Website Requirements Document

## 1. Website Name
CocoKrishna (A modern fusion of 'Coco' representing coconut and 'Krishna' honoring the farm's heritage)

## 2. Website Description
An e-commerce platform specializing in coconut-based products from Krishna Coconut Farm, offering a curated selection of natural coconut items including coconut water, coconut oil, coconut snacks, and coconut-based beauty products. The website's core functionality enables customers to select specific farms, browse farm profiles, and purchase products directly from Krishna Coconut Farm and partner farms through a farm-to-customer program. The platform aims to provide customers with premium quality coconut products while showcasing the brand's commitment to natural and sustainable sourcing.

## 3. Website Features
\n### 3.1 Homepage
- Automatic rotating background slideshow featuring farm landscapes, coconut groves, harvest scenes, and product imagery (5-7 images with smooth transitions every 5 seconds)
- Hero banner showcasing featured products and promotional campaigns
- Product category navigation menu with functional links\n- Featured product displays with images and pricing in Indian Rupees (₹)
- Farm-to-customer program highlight section with direct farm selection
- Brand story section highlighting natural and sustainable values
- Customer testimonials and reviews\n- Newsletter subscription form
- Live farm updates widget
- Quick Links section with working navigation to key pages (About Us, Contact, FAQs, Shipping Info, Returns Policy)
- Categories section with functional navigation to all product categories
- Support section with working links to customer service, live chat, help center, and contact form

### 3.2 Product Catalog
- Product listing pages organized by categories (beverages, oils, snacks, beauty products, fresh coconuts)\n- Product filtering options (price range in ₹, product type, size, origin farm)
- Product sorting functionality (newest, price, popularity, farm location)
- Grid and list view options\n- Quick view functionality for products
- Farm filter to show products from specific farms
\n### 3.3 Product Detail Pages
- High-quality product images with zoom functionality
- Detailed product descriptions and specifications
- Nutritional information and ingredients list
- Price displayed in Indian Rupees (₹) with availability status
- Add to cart functionality\n- Related product recommendations
- Customer reviews and ratings section
- Farm origin information with clickable link to farm profile
- Farm-specific pricing display\n\n### 3.4 Farm-to-Customer Program (Core Feature)
- Farm selection interface on homepage and dedicated farms page
- Interactive farm map showing Krishna Coconut Farm and partner farm locations with functional navigation
- Comprehensive farm profile pages including:
  + Farm photo galleries
  + Detailed farm descriptions and farmer stories
  + Farm certifications and quality standards
  + Available products from each farm with prices in ₹
  + Farm contact information
- Farm-specific product catalog with direct purchase options
- Fresh coconut ordering system with harvest scheduling
- Delivery timeline calculator based on customer location
- Subscription options for regular fresh coconut deliveries with pricing in ₹
- Farm visit booking functionality
- Working internal navigation within farms page (farm list, map view, featured farms)

### 3.5 Shopping Cart
- Cart summary with product thumbnail images, names, and quantities
- Visual display of coconut products with clear product photos
- Individual coconut count indicator for fresh coconut orders
- Farm name display for each product
- Quantity adjustment options with +/- buttons
- Remove items functionality
- Subtotal and total price calculation in Indian Rupees (₹)
- Proceed to checkout button
- Continue shopping option
- Save cart for later functionality
- Estimated delivery date for each item
\n### 3.6 Checkout Process
- Shipping information form with Indian address format
- Delivery method selection (standard, express, farm-direct) with prices in ₹
- Payment method options powered by Razorpay\n- Order summary review with all prices in Indian Rupees (₹)
- Order confirmation page\n- Estimated delivery date display
\n### 3.7 Payment Integration (Razorpay)
- Razorpay payment gateway integration configured for India
- Currency: Indian Rupee (INR/₹)
- Supported payment methods:\n  + Credit/Debit Cards (Visa, Mastercard, American Express, RuPay, Maestro)
  + UPI (Unified Payments Interface)
  + Net Banking (50+ banks supported)
  + Wallets (Paytm, PhonePe, Google Pay, Mobikwik, Freecharge, Airtel Money)
  + EMI options (Credit Card EMI, Debit Card EMI, Cardless EMI)
  + Pay Later options (LazyPay, PayLater by ICICI)
- Secure payment processing with PCI DSS Level 1 compliance
- Real-time payment confirmation\n- Automatic invoice generation in₹
- Refund processing through Razorpay dashboard
- Payment failure handling with retry options
- GST (Goods and Services Tax) calculation and display
- Razorpay webhook integration for payment status updates
- Test mode and live mode configuration options
- Payment link generation for offline orders
- Subscription and recurring payment support

### 3.8 User Account\n- User registration and login\n- Profile management\n- Order history tracking with amounts in ₹
- Saved addresses (Indian format)
- Wishlist functionality\n- Farm subscription management
- Loyalty points dashboard with rupee value display
- Favorite farms list
\n### 3.9 Blog & Resources
- Articles about coconut health benefits\n- Recipes using coconut products
- Sustainability and farming practices stories
- Video content from Krishna Coconut Farm
- Seasonal coconut guides
\n### 3.10 About Us\n- Company name: CocoBloom
- CocoBloom story and mission statement
- Sourcing and sustainability practices
- Company values and commitments
- Meet the team section
- Partner farms introduction
- Correct company information and branding throughout the page

### 3.11 Contact\n- Contact form with proper redirection functionality
- Correct company contact information:\n  + Call Us: Display accurate phone number
  + Email: Display correct email address
  + Visit Us: Display accurate physical address
- Customer service information
- FAQ section\n- Social media links
- Live chat support
- All contact details must reflect original/correct values
- Proper form submission and redirection handling

### 3.12 FAQ Page
- Frequently asked questions organized by categories
- Search functionality for FAQs
- Email Us section with:\n  + Correct email address display
  + Working email redirection/mailto link functionality
  + Proper form submission if contact form is included
- Expandable/collapsible question sections
- Related articles suggestions

### 3.13 Wholesale & B2B
- Bulk ordering information with pricing in ₹
- Business account registration
- Custom packaging options
- Volume pricing tiers in Indian Rupees\n- Partnership inquiry form
\n### 3.14 Sustainability Hub
- Environmental impact metrics
- Carbon footprint calculator\n- Recycling program information
- Community initiatives showcase
- Sustainability certifications

### 3.15 Gift Registry
- Create gift registry functionality
- Registry search and management
- Gift wrapping options with prices in ₹
- Personalized gift messages
\n### 3.16 Loyalty Program
- Points earning system with rupee conversion
- Rewards catalog with prices in ₹
- Member exclusive offers
- Referral program\n- Tier benefits overview

### 3.17 Admin Panel
- Admin login with secure authentication
- Dashboard with key metrics overview (orders, revenue in ₹, inventory status)
\n#### 3.17.1 Content Management
- Homepage slideshow image management:\n  + Upload/delete slideshow images
  + Set image order and transition timing
  + Preview slideshow\n\n#### 3.17.2 Farm Management Module (Enhanced)
- Farm list view with search and filter options
- Add new farm functionality:\n  + Farm name and description input
  + Farm location (address and map coordinates)
  + Upload multiple farm images (landscapes, facilities, harvest scenes)
  + Add farmer stories and profiles
  + Set farm certifications and quality standards
  + Add farm contact information
- Edit existing farm profiles:\n  + Update all farm information fields
  + Replace or add new farm images
  + Modify farm descriptions and content
  + Update farmer stories\n  + Edit farm location on interactive map
- Delete farm profiles with confirmation
- Farm image gallery management:\n  + Upload multiple images per farm
  + Set featured image for farm profile
  + Reorder images via drag-and-drop
  + Delete individual images
  + Add image captions and descriptions
- Farm content editor:
  + Rich text editor for farm descriptions
  + Update farm story sections
  + Edit farmer profiles and bios
  + Manage farm certifications display
- Farm status management (active/inactive)
- Farm product assignment and pricing:\n  + Link products to specific farms
  + Set farm-specific product prices in ₹
  + Update product availability per farm
  + Manage farm inventory levels
  + Bulk price update tools
\n#### 3.17.3 Product Management
- Add/edit/delete products
- Upload product images
- Update pricing in Indian Rupees (₹) and inventory
- Manage product categories
- Assign products to farms
- Set farm-specific pricing for products
- Update product prices by farm:\n  + Individual product price updates
  + Bulk price change tools
  + Price history tracking
  + Farm-wise price comparison view

#### 3.17.4 Blog Management Module (New)
- Blog post list view with search and filter options
- Add new blog post functionality:
  + Blog title and content input with WYSIWYG editor
  + Rich text formatting options (headings, bold, italic, lists, links)
  + Upload multiple images for blog posts
  + Set featured image for blog post
  + Add image captions and alt text
  + Insert images within blog content at desired positions
  + Category and tag assignment
  + SEO meta title and description fields
  + Publish date scheduling
  + Author selection\n  + Draft/Published status toggle
- Edit existing blog posts:
  + Update all blog content and metadata
  + Replace or add new images
  + Reorder images in gallery
  + Modify categories and tags
  + Update publication status and date
- Delete blog posts with confirmation
- Blog image management:
  + Upload multiple images per blog post
  + Drag-and-drop image upload interface
  + Image cropping and resizing tools
  + Delete individual images
  + Set image as featured/thumbnail
  + Bulk image upload capability
- Blog category management:
  + Create/edit/delete blog categories
  + Assign category colors and icons
- Blog tag management:
  + Create/edit/delete tags
  + Tag suggestions based on content
- Blog preview functionality before publishing
- Blog analytics dashboard (views, engagement metrics)

#### 3.17.5 Payment Configuration
- Razorpay API key management (test and live keys)
- Payment method enable/disable options
- Transaction history and reports in ₹
- Refund management interface
- GST rate configuration
- Webhook URL configuration
- Settlement reports and payout tracking

#### 3.17.6 Navigation & Content Management
- Quick Links section management:\n  + Add/edit/delete quick links
  + Set link URLs and labels
  + Reorder links\n  + Test link functionality
- Categories navigation management:
  + Update category links
  + Set category display order
  + Enable/disable categories
  + Verify navigation paths
- Support section management:
  + Update support page links
  + Edit customer service information
  + Manage help center content
  + Configure live chat settings
\n#### 3.17.7 Contact Information Management
- Update company contact details:\n  + Phone number management
  + Email address configuration
  + Physical address updates
  + Business hours settings
- Manage customer service information\n- Edit social media links
- Verify and test all contact form redirections

#### 3.17.8 Blog Content Management
- Create/edit/delete blog articles
- Upload article images and videos
- Manage article categories and tags
\n#### 3.17.9 Order & Customer Management
- Order management and tracking with payment status
- Customer data management\n- Newsletter subscriber list management
\n#### 3.17.10 Website Settings
- General website configuration options
- Company information settings (name, branding)
- SEO settings\n- Email notification templates
- Shipping and delivery settings
\n## 4. Product Categories
- Coconut Beverages (coconut water, coconut milk)\n- Coconut Oils (cooking oil, virgin coconut oil)
- Coconut Snacks (coconut chips, dried coconut)
- Coconut Beauty Products (coconut oil for skin, hair care products)
- Fresh Coconuts (direct from Krishna Coconut Farm, various varieties)
- Gift Sets and Bundles
- Wholesale & Bulk Orders

## 5. Design Style\n\n### 5.1 Color Scheme - Modern Gradient Palette
- Primary Gradient: Tropical sunset gradient from warm coral (#FF6B6B) to deep ocean blue (#4ECDC4), used for hero sections and primary CTAs
- Secondary Gradient: Natural earth gradient from sandy beige (#F7DC6F) to forest green (#52B788), applied to content cards and feature sections
- Accent Gradient: Premium gold gradient from light champagne (#F8E9A1) to rich bronze (#C9A961), reserved for premium features and loyalty program
- Background: Clean white (#FFFFFF) with subtle gradient overlays (linear-gradient from #FAFAFA to #F5F5F5) for depth\n- Text: Charcoal gray (#2D3436) for primary text, soft gray (#636E72) for secondary content

### 5.2 Modern Art-Inspired Visual Elements
- Geometric abstract shapes with gradient fills as decorative elements throughout pages
- Asymmetric layout blocks with overlapping gradient cards creating visual interest
- Minimalist line art illustrations of coconuts and palm leaves with gradient strokes
- Glassmorphism effect on navigation and modal windows (backdrop-filter: blur(10px) with semi-transparent gradient backgrounds)
- Neumorphic buttons with subtle gradient shadows for tactile feel
- Fluid blob shapes with animated gradient transitions as section dividers
- Contemporary typography pairing: Bold sans-serif headings (Poppins) with clean body text (Inter)

### 5.3 Homepage & Main Pages
- Layout: Asymmetric grid system with staggered content blocks, full-bleed gradient hero sections, floating cards with gradient borders (2px), generous negative space for breathing room
- Interactive Effects: Gradient shift on hover (transition: 0.4s ease), parallax scrolling with gradient overlay depth, smooth morphing animations between gradient states, magnetic cursor effect on interactive elements
- Visual Hierarchy: Large gradient-filled headings (48-64px), medium section titles with gradient text effect (background-clip: text), clear content separation using gradient divider lines
\n### 5.4 Product Pages
- Card Design: White cards with gradient border glow on hover, product images with subtle gradient overlay at bottom for price display in ₹, floating '+' button with gradient fill for quick add\n- Grid Layout: Masonry-style responsive grid (3 columns desktop, 2 tablet, 1 mobile) with varied card heights, gradient loading skeleton screens\n- Product Details: Gradient progress bars for stock levels, gradient badges for new/featured items, smooth image carousel with gradient navigation arrows
\n### 5.5 Shopping Cart & Checkout
- Cart Interface: Streamlined single-page cart with gradient summary card, product thumbnails with gradient quantity badges, gradient progress stepper for checkout stages\n- Payment Section: Razorpay payment form with gradient card input fields, secure payment badge with gradient background, supported payment method icons with gradient hover effects
- Visual Feedback: Gradient success animations for item additions and payment confirmation, smooth slide transitions between checkout steps, gradient loading states for payment processing
- Trust Elements: Gradient security badges, Razorpay payment icons with subtle gradient backgrounds, gradient-highlighted total price section in ₹

### 5.6 Content Layout Optimization
- Improved Content Alignment: Left-aligned text blocks with consistent60-80character line length for readability, centered headings with gradient underlines, balanced image-to-text ratios (40:60)
- Section Spacing: Consistent vertical rhythm with 80px section gaps, 40px between content blocks, 24px paragraph spacing
- Typography Hierarchy: Clear size progression (H1: 48px, H2: 36px, H3: 28px, Body: 16px) with gradient accent colors for emphasis
- Mobile Optimization: Single-column flow with full-width gradient sections, touch-friendly 48px minimum button heights, collapsible sections with gradient expand indicators

### 5.7 Interactive Elements & Animations
- Gradient hover effects with0.3s cubic-bezier transitions\n- Scroll-triggered fade-in animations with gradient reveals
- Micro-interactions: Gradient ripple effect on button clicks, smooth gradient color shifts on form focus states
- Loading animations: Gradient shimmer effect for content placeholders, animated gradient spinner for page loads
- Page transitions: Gradient wipe transitions between major sections\n
### 5.8 Farm-to-Customer Section
- Visual Style: Immersive full-width sections with diagonal gradient overlays, interactive farm map with gradient location pins, photo galleries with gradient lightbox backgrounds\n- Content Cards: Farmer story cards with gradient top borders, video thumbnails with gradient play button overlays, timeline design with gradient connecting lines
- Navigation: Clear breadcrumb navigation with gradient separators, sticky farm filter sidebar with gradient background, smooth scroll-to-section functionality

### 5.9 Blog & Content Pages
- Reading Experience: Centered content column (720px max-width) with gradient sidebar accents, featured images with gradient caption overlays, pull quotes with gradient left border (4px)
- Article Cards: Grid layout with gradient hover lift effect, category tags with gradient backgrounds, reading time indicator with gradient icon
\n### 5.10 Admin Panel Design
- Layout: Clean dashboard interface with sidebar navigation, data tables with gradient header rows, card-based widgets for key metrics\n- Color Scheme: Professional dark sidebar (#2D3436) with gradient accent highlights, white content area with subtle shadows\n- Forms: Organized input fields with gradient focus states, drag-and-drop image upload areas with gradient borders, WYSIWYG editor for content creation
- Interactive Elements: Gradient action buttons, confirmation modals with gradient headers, toast notifications with gradient backgrounds
- Farm Management Interface: Tabbed layout for farm sections, image gallery grid with gradient upload placeholders, inline editing with gradient save indicators
- Blog Management Interface: List view with thumbnail previews, quick edit buttons with gradient hover states, image upload modal with drag-and-drop zone, rich text editor with gradient toolbar

## 6. Reference Files
1. Research Report: /workspace/app-7oolare8az29/docs/report.md