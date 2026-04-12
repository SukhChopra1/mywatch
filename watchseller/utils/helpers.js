/**
 * Utility Functions for Watch Seller Platform
 * Common helpers used across the application
 */

// ==================== FORMATTING ====================

/**
 * Format currency to Indian Rupees
 * @param {number} amount
 * @returns {string} Formatted amount (e.g., "₹12,999")
 */
function formatCurrency(amount) {
    if (!amount) return "₹0";
    return "₹" + amount.toLocaleString("en-IN");
}

/**
 * Calculate discount amount
 * @param {number} originalPrice
 * @param {number} discountPercent
 * @returns {number} Discount amount
 */
function calculateDiscount(originalPrice, discountPercent) {
    return originalPrice * (discountPercent / 100);
}

/**
 * Calculate final price after discount
 * @param {number} originalPrice
 * @param {number} discountPercent
 * @returns {number} Final price
 */
function calculateFinalPrice(originalPrice, discountPercent) {
    return originalPrice - calculateDiscount(originalPrice, discountPercent);
}

/**
 * Format date to readable format
 * @param {Date} date
 * @returns {string} Formatted date
 */
function formatDate(date) {
    return new Date(date).toLocaleDateString("en-IN", {
        year: "numeric",
        month: "long",
        day: "numeric"
    });
}

/**
 * Format date and time
 * @param {Date} date
 * @returns {string} Formatted datetime
 */
function formatDateTime(date) {
    return new Date(date).toLocaleString("en-IN");
}

// ==================== VALIDATION ====================

/**
 * Validate email format
 * @param {string} email
 * @returns {boolean}
 */
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

/**
 * Validate phone number (Indian)
 * @param {string} phone
 * @returns {boolean}
 */
function isValidPhone(phone) {
    const phoneRegex = /^[0-9]{10}$/;
    return phoneRegex.test(phone.replace(/\D/g, ""));
}

/**
 * Validate pincode (Indian)
 * @param {string} pincode
 * @returns {boolean}
 */
function isValidPincode(pincode) {
    const pincodeRegex = /^[0-9]{6}$/;
    return pincodeRegex.test(pincode);
}

/**
 * Validate coupon code format
 * @param {string} code
 * @returns {boolean}
 */
function isValidCouponCode(code) {
    const codeRegex = /^[A-Z0-9]{3,20}$/;
    return codeRegex.test(code);
}

/**
 * Validate product rating
 * @param {number} rating
 * @returns {boolean}
 */
function isValidRating(rating) {
    return rating >= 1 && rating <= 5 && Number.isInteger(rating);
}

// ==================== CALCULATIONS ====================

/**
 * Calculate total tax amount
 * @param {number} subtotal
 * @param {number} taxRate (percentage)
 * @returns {number} Tax amount
 */
function calculateTax(subtotal, taxRate = 5) {
    return subtotal * (taxRate / 100);
}

/**
 * Calculate total with tax
 * @param {number} subtotal
 * @param {number} taxRate (percentage)
 * @returns {number} Total with tax
 */
function calculateTotal(subtotal, taxRate = 5) {
    return subtotal + calculateTax(subtotal, taxRate);
}

/**
 * Calculate product rating from reviews
 * @param {array} reviews Array of review objects with rating
 * @returns {number} Average rating
 */
function calculateAverageRating(reviews) {
    if (!reviews || reviews.length === 0) return 0;
    const sum = reviews.reduce((acc, review) => acc + review.rating, 0);
    return (sum / reviews.length).toFixed(1);
}

/**
 * Calculate discount percentage
 * @param {number} originalPrice
 * @param {number} sellingPrice
 * @returns {number} Discount percentage
 */
function calculateDiscountPercent(originalPrice, sellingPrice) {
    if (originalPrice <= 0) return 0;
    return Math.round(((originalPrice - sellingPrice) / originalPrice) * 100);
}

// ==================== STRING OPERATIONS ====================

/**
 * Capitalize first letter
 * @param {string} str
 * @returns {string}
 */
function capitalizeFirst(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
}

/**
 * Slugify string for URLs
 * @param {string} str
 * @returns {string}
 */
function slugify(str) {
    return str
        .toLowerCase()
        .trim()
        .replace(/[^\w\s-]/g, "")
        .replace(/[\s_]+/g, "-")
        .replace(/^-+|-+$/g, "");
}

/**
 * Generate random coupon code
 * @returns {string} Random coupon code
 */
function generateCouponCode() {
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
    let code = "";
    for (let i = 0; i < 8; i++) {
        code += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return code;
}

/**
 * Generate order ID
 * @returns {string} Order ID
 */
function generateOrderId() {
    const timestamp = Date.now().toString(36).toUpperCase();
    const random = Math.random().toString(36).substr(2, 5).toUpperCase();
    return `ORD-${timestamp}-${random}`;
}

/**
 * Truncate text
 * @param {string} text
 * @param {number} length
 * @returns {string}
 */
function truncateText(text, length = 100) {
    if (text.length <= length) return text;
    return text.substr(0, length) + "...";
}

// ==================== PRODUCT HELPERS ====================

/**
 * Calculate stock status
 * @param {number} stock
 * @returns {string} Status (In Stock, Low Stock, Out of Stock)
 */
function getStockStatus(stock) {
    if (stock === 0) return "Out of Stock";
    if (stock < 5) return "Low Stock";
    return "In Stock";
}

/**
 * Get badge color for stock status
 * @param {number} stock
 * @returns {string} Color class
 */
function getStockBadgeColor(stock) {
    if (stock === 0) return "badge-danger";
    if (stock < 5) return "badge-warning";
    return "badge-success";
}

/**
 * Filter products by category
 * @param {array} products
 * @param {string} category
 * @returns {array} Filtered products
 */
function filterByCategory(products, category) {
    if (!category || category === "all") return products;
    return products.filter(p => p.category === category);
}

/**
 * Sort products
 * @param {array} products
 * @param {string} sortBy (price-asc, price-desc, newest, rating)
 * @returns {array} Sorted products
 */
function sortProducts(products, sortBy = "newest") {
    const sorted = [...products];
    
    switch (sortBy) {
        case "price-asc":
            return sorted.sort((a, b) => a.price - b.price);
        case "price-desc":
            return sorted.sort((a, b) => b.price - a.price);
        case "rating":
            return sorted.sort((a, b) => b.rating - a.rating);
        case "newest":
        default:
            return sorted.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    }
}

// ==================== ANALYTICS ====================

/**
 * Calculate conversion rate
 * @param {number} conversions
 * @param {number} total
 * @returns {number} Conversion rate percentage
 */
function calculateConversionRate(conversions, total) {
    if (total === 0) return 0;
    return ((conversions / total) * 100).toFixed(2);
}

/**
 * Calculate revenue per order
 * @param {number} totalRevenue
 * @param {number} totalOrders
 * @returns {number} Revenue per order
 */
function calculateRevenuePerOrder(totalRevenue, totalOrders) {
    if (totalOrders === 0) return 0;
    return (totalRevenue / totalOrders).toFixed(2);
}

/**
 * Get performance status
 * @param {number} current
 * @param {number} previous
 * @returns {object} {status, percentage}
 */
function getPerformanceStatus(current, previous) {
    if (previous === 0) {
        return {
            status: current > 0 ? "up" : "neutral",
            percentage: 0
        };
    }
    
    const percentage = (((current - previous) / previous) * 100).toFixed(2);
    return {
        status: current > previous ? "up" : current < previous ? "down" : "neutral",
        percentage: Math.abs(percentage)
    };
}

// ==================== EXPORTS ====================

module.exports = {
    // Formatting
    formatCurrency,
    calculateDiscount,
    calculateFinalPrice,
    formatDate,
    formatDateTime,
    
    // Validation
    isValidEmail,
    isValidPhone,
    isValidPincode,
    isValidCouponCode,
    isValidRating,
    
    // Calculations
    calculateTax,
    calculateTotal,
    calculateAverageRating,
    calculateDiscountPercent,
    
    // String Operations
    capitalizeFirst,
    slugify,
    generateCouponCode,
    generateOrderId,
    truncateText,
    
    // Product Helpers
    getStockStatus,
    getStockBadgeColor,
    filterByCategory,
    sortProducts,
    
    // Analytics
    calculateConversionRate,
    calculateRevenuePerOrder,
    getPerformanceStatus
};
