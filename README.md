# Watch Seller E-Commerce Platform

A full-stack MERN-based e-commerce platform specifically designed for selling premium watches.

## 🎯 Project Overview

This project provides a complete e-commerce solution for Watch Seller owned by **Sukhvinder Chopra**. It includes comprehensive product management, user authentication, order processing, reviews, wishlists, and analytics.

## 📦 Database Schemas (New)

### 1. **Product Schema** (Enhanced)
- Core watch details: brand, material, movement type, water resistance
- Watch-specific fields: case size, warranty, rating, review count
- Discount tracking: original price, discount percentage
- Stock management and availability control

### 2. **Review Schema** ⭐
- User ratings (1-5 stars)
- Review titles and detailed comments
- Verified purchase badge
- Helpful/Not Helpful tracking
- Auto-updates product rating on save

```javascript
// Example
{
  product: ObjectId,
  user: ObjectId,
  rating: 5,
  title: "Excellent Quality",
  comment: "Best watch I've bought",
  verified: true
}
```

### 3. **Wishlist Schema** ❤️
- Save watches for later
- Track original and current prices
- Price drop notifications
- Quick access to favorite items

### 4. **ProductSpecifications Schema** 🔧
- Detailed watch components: case, crystal, dial, strap, clasp
- Movement details: caliber, power reserve
- Features and complications (chronograph, GMT, etc.)
- Origin and warranty information

### 5. **Newsletter Schema** 📧
- Email subscription management
- Interest-based categorization
- Subscription status tracking (active/unsubscribed)
- Email metrics (count, last sent date)

### 6. **StoreInfo Schema** 🏪
- Store details and owner information
- Business registration documents (GST, PAN)
- Bank account details (encrypted in production)
- Social media links
- Store policies (return, shipping, warranty)
- Operating hours
- Tax configuration

### 7. **Invoice Schema** 📄
- Auto-generated invoice numbers (Format: INV-YEAR-XXXX)
- Order-to-invoice linking
- Payment tracking
- Shipping information
- Tax calculations
- Full order itemization

### 8. **Analytics Schema** 📊
- Daily metrics: orders, revenue, new users
- Product-level analytics: views, conversions, sales
- Category performance tracking
- Payment method analysis
- Top products ranking
- Customer metrics (retention, AOV)

### 9. **Coupon/Promo Schema** 🎟️
- Flexible discount types: percentage or fixed amount
- Usage limits: total and per-user
- Date range validation
- Category and product-specific coupons
- Coupon redemption tracking
- Minimum order value requirements

### 10. **Notification Schema** 🔔
- User notification management
- Price drop alerts
- Order status updates
- Promotional notifications

## 🎨 Product Categories

1. **Classic** - Timeless everyday watches
2. **Sport** - Performance and durability focused
3. **Luxury** - Premium and high-end watches
4. **Smartwatch** - Connected devices
5. **Vintage** - Retro and collectible styles
6. **Elegant** - Formal and dress watches

## 👤 Owner Information

- **Name**: Sukhvinder Chopra
- **Email**: sukhvinder@watchseller.com
- **Phone**: +91 8506-880-555
- **Availability**: Mon - Sat (9:00 AM - 8:00 PM)

## ✨ Key Features

### For Customers
✅ Browse 18+ premium watch products
✅ Advanced product filtering by category
✅ Add to wishlist for price tracking
✅ Leave detailed product reviews with ratings
✅ Secure checkout with multiple payment options
✅ Order tracking and status updates
✅ Newsletter subscription
✅ User account management

### For Admin
✅ Comprehensive product management
✅ Order processing and fulfillment
✅ Real-time analytics and sales metrics
✅ Coupon and promotion management
✅ Customer communication via newsletter
✅ Store settings and policy management
✅ Inventory tracking and stock alerts

## 💳 Payment Methods
- Cash on Delivery (COD)
- UPI Transfers
- Credit/Debit Cards
- Net Banking

## 📊 Sample Product Data

The project includes 18 premium watches with:
- Realistic pricing (₹3,499 - ₹34,999)
- Discount tracking (14-30% discounts)
- Real watch specifications
- Professional product images (Unsplash)
- Complete brand and material information

Example Products:
- Elegance Pro Chronograph (₹12,999)
- Ultra Think Smartwatch Elite (₹19,999)
- Pro Deep Sea Diver (₹24,999)
- Luxury Perpetual Calendar (₹34,999)

## 🛠 Technology Stack

**Frontend:**
- HTML5, CSS3, JavaScript
- EJS Templating
- Frontend forms with validation

**Backend:**
- Node.js & Express.js
- MongoDB & Mongoose

**Security:**
- Password hashing with bcrypt
- JWT authentication
- Session management with connect-mongo

**Storage:**
- MongoDB Atlas (Cloud)
- Image hosting via Unsplash CDN

## 📁 File Structure

```
models/
  ├── Product.js                 # Enhanced watch products
  ├── User.js                    # User accounts
  ├── Order.js                   # Order management
  ├── Cart.js                    # Shopping cart
  ├── Review.js                  # Product reviews ⭐
  ├── Wishlist.js                # Saved watches ❤️
  ├── ProductSpecifications.js    # Watch details 🔧
  ├── Newsletter.js              # Email lists 📧
  ├── StoreInfo.js               # Store settings 🏪
  ├── Invoice.js                 # Invoices 📄
  ├── Analytics.js               # Sales metrics 📊
  ├── Coupon.js                  # Promotions 🎟️
  └── Notification.js            # Alerts 🔔

controllers/
  ├── authcontroller.js
  ├── productController.js
  ├── cartcontroller.js
  ├── ordercontroller.js
  └── admincontroller.js

routes/
  ├── authroutes.js
  ├── productRoutes.js
  ├── cartRoutes.js
  └── adminroute.js
```

## 🚀 Getting Started

1. **Setup Environment**
   ```bash
   npm install
   ```

2. **Configure Environment Variables** (.env)
   ```
   MONGO_URI=your_mongodb_url
   EMAIL_USER=your_email
   EMAIL_PASS=your_email_password
   ```

3. **Seed Database**
   ```bash
   npm run seed
   ```

4. **Start Server**
   ```bash
   npm run dev  # development
   npm start    # production
   ```

## 📧 Email Configuration

The project uses Gmail SMTP. To enable email:

1. Enable 2-Factor Authentication on Gmail
2. Generate App-specific password
3. Update EMAIL_PASS in .env

## 🎁 Future Enhancements

- [ ] Integration with payment gateways (Razorpay, PayU)
- [ ] SMS notifications
- [ ] AI-powered product recommendations
- [ ] Advanced analytics dashboard
- [ ] Multi-language support
- [ ] Mobile app
- [ ] Subscription/Membership plans
- [ ] Live chat support
- [ ] Wishlist sharing
- [ ] Product comparison tool

## 📝 Notes

- All prices are in Indian Rupees (₹)
- Default tax rate: 5% (GST)
- Stock tracking is real-time
- Automatic product rating calculation from reviews
- Invoice numbers are auto-generated
- Store hours: Mon-Sat, 9 AM - 8 PM

## 🔐 Security

- Passwords encrypted with bcrypt
- Sessions stored in MongoDB
- CSRF protection enabled
- Input validation and sanitization
- Secure cookie settings (httpOnly, sameSite)

---

**Store Owner**: Sukhvinder Chopra  
**Platform**: Watch Seller E-Commerce  
**Version**: 1.0.0  
**Last Updated**: April 2026
