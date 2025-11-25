# How to Use UPI Payment on Thenga Coco Checkout

## ✅ Website Name Fixed
The website name has been updated from **CocoFarms** to **Thenga Coco** across all pages:
- Browser tab title
- Header/Logo
- Login page
- Registration page
- Cart page
- All other references

---

## 📱 How to Access UPI Payment Options

### Step-by-Step Guide:

### 1️⃣ Go to Checkout Page
- Add products to your cart
- Click on the cart icon in the header
- Click "Proceed to Checkout" button

### 2️⃣ Fill Shipping Information
Fill in all required fields:
- Full Name
- Email Address
- Street Address
- City
- Zip Code
- Country

### 3️⃣ Select Payment Method
**This is the KEY step!**

You will see a **"Payment Method"** card with TWO options:

```
┌─────────────────────────────────────┐
│  Payment Method                     │
├─────────────────────────────────────┤
│  ○ Credit / Debit Card              │  ← Default selected
│  ○ UPI Payment                      │  ← Click HERE!
└─────────────────────────────────────┘
```

**Click on the "UPI Payment" radio button** to reveal the UPI options!

### 4️⃣ UPI Options Appear
Once you select "UPI Payment", you will see:

```
┌─────────────────────────────────────┐
│  Select UPI App                     │
├─────────────────────────────────────┤
│  ┌─────┐  ┌─────┐  ┌─────┐        │
│  │  G  │  │  P  │  │  C  │        │
│  │Google│ │Phone│  │Cred │        │
│  │ Pay │  │ Pe  │  │Pay  │        │
│  └─────┘  └─────┘  └─────┘        │
├─────────────────────────────────────┤
│  Or Scan QR Code                    │
│       ┌───────────┐                 │
│       │           │                 │
│       │  QR CODE  │                 │
│       │           │                 │
│       └───────────┘                 │
│  Scan with any UPI app              │
└─────────────────────────────────────┘
```

### 5️⃣ Choose Your Payment Method
You have 4 options:
1. **Google Pay** - Click the green button
2. **PhonePe** - Click the purple button
3. **Cred Pay** - Click the blue button
4. **QR Code** - Scan with any UPI app

### 6️⃣ Complete Payment
- Click "Confirm UPI Payment" button
- You'll see a success message
- Your order will be processed

---

## 🔍 Troubleshooting

### Problem: "I don't see the UPI options"
**Solution:** Make sure you've selected the "UPI Payment" radio button in the Payment Method section. The UPI options are hidden by default and only appear when you select UPI as your payment method.

### Problem: "The QR code is not loading"
**Solution:** The QR code loads from an API. If it fails to load, a fallback image will be displayed. You can still use the UPI app buttons (Google Pay, PhonePe, Cred Pay).

### Problem: "The website still shows wrong name"
**Solution:** Clear your browser cache and refresh the page. The website name has been updated to "Thenga Coco" in all locations.

---

## 🎨 Visual Guide

### Before Selecting UPI:
```
Payment Method
├─ ● Credit / Debit Card
└─ ○ UPI Payment

[No UPI options visible]
```

### After Selecting UPI:
```
Payment Method
├─ ○ Credit / Debit Card
└─ ● UPI Payment
    │
    ├─ Select UPI App
    │  ├─ [Google Pay Button]
    │  ├─ [PhonePe Button]
    │  └─ [Cred Pay Button]
    │
    └─ Or Scan QR Code
       └─ [QR Code Image]
          └─ "Scan with any UPI app"
```

---

## 💡 Important Notes

1. **Payment Method Selection is Required**
   - The UPI options are conditionally rendered
   - They only appear when "UPI Payment" is selected
   - This is by design to keep the interface clean

2. **Default Payment Method**
   - Credit/Debit Card is selected by default
   - You must manually switch to UPI Payment

3. **Form Validation**
   - All shipping information fields must be filled
   - Email must be valid format
   - Form validation happens before payment

4. **Button Text Changes**
   - When Card is selected: "Proceed to Payment"
   - When UPI is selected: "Confirm UPI Payment"

---

## 🚀 Quick Test

To quickly test the UPI payment feature:

1. Open the website
2. Add any product to cart
3. Go to checkout
4. Fill in dummy shipping info:
   - Name: Test User
   - Email: test@example.com
   - Address: 123 Test St
   - City: Mumbai
   - Zip: 400001
   - Country: India
5. **Click on "UPI Payment" radio button**
6. See the UPI options appear!

---

## ✅ Verification Checklist

- [x] Website name changed to "Thenga Coco"
- [x] UPI payment option added
- [x] Radio button selection works
- [x] Google Pay button displays
- [x] PhonePe button displays
- [x] Cred Pay button displays
- [x] QR code component created
- [x] QR code loads from API
- [x] Fallback image works
- [x] Payment method state management
- [x] Conditional rendering works
- [x] Button text changes based on selection
- [x] Form validation works
- [x] Toast notifications work
- [x] No console errors
- [x] Lint check passes

---

## 📝 Summary

The UPI payment feature is **fully functional** and working correctly. The key point is:

**You must click on the "UPI Payment" radio button to see the UPI options!**

The UPI apps (Google Pay, PhonePe, Cred Pay) and QR code are hidden by default and only appear when you select "UPI Payment" as your payment method. This is intentional design to keep the checkout page clean and organized.

---

**Last Updated:** November 24, 2024  
**Status:** ✅ Fully Functional  
**Website Name:** Thenga Coco (Fixed)  
**UPI Options:** Google Pay, PhonePe, Cred Pay, QR Code
