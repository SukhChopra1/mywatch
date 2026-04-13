const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
{
    name: {
        type: String,
        required: [true, "Please provide a watch name"],
        trim: true,
        unique: true
    },

    price: {
        type: Number,
        required: [true, "Price is required"],
        min: [0, "Price cannot be negative"]
    },

    category: {
        type: String,
        required: [true, "Category is required"],
        enum: [
            "classic",
            "sport",
            "luxury",
            "smartwatch",
            "vintage",
            "elegant"
        ],
        lowercase: true,
        trim: true
    },

    // ✅ Store full image path for frontend
    image: {
        type: String,
        default: "https://placehold.co/400x300?text=Watch"
    },

    description: {
        type: String,
        trim: true,
        maxlength: [500, "Description cannot exceed 500 characters"],
        default: "Premium watch crafted for style and performance."
    },

    // ✅ WATCH-SPECIFIC FIELDS
    brand: {
        type: String,
        trim: true,
        default: "Premium Brand"
    },

    material: {
        type: String,
        enum: ["Stainless Steel", "Titanium", "Gold", "Rose Gold", "Aluminum", "Leather", "Ceramic", "Rubber", "Plastic"],
        default: "Stainless Steel"
    },

    movement: {
        type: String,
        enum: ["Quartz", "Automatic", "Manual", "Smartwatch", "Solar"],
        default: "Quartz"
    },

    waterResistance: {
        type: String,
        default: "3 ATM (30m)"
    },

    caseSize: {
        type: String,
        default: "42mm"
    },

    warranty: {
        type: String,
        default: "2 Years"
    },

    rating: {
        type: Number,
        min: [0, "Rating cannot be less than 0"],
        max: [5, "Rating cannot exceed 5"],
        default: 0
    },

    reviewCount: {
        type: Number,
        default: 0
    },

    // ✅ STOCK CONTROL
    stock: {
        type: Number,
        required: [true, "Stock quantity is required"],
        min: [0, "Stock cannot be negative"],
        default: 0
    },

    // ✅ Manual override + auto-toggle via middleware
    isAvailable: {
        type: Boolean,
        default: true
    },

    // ✅ NEW: Discount tracking
    discount: {
        type: Number,
        min: [0, "Discount cannot be negative"],
        max: [100, "Discount cannot exceed 100"],
        default: 0
    },

    originalPrice: {
        type: Number,
        min: [0, "Price cannot be negative"]
    }

},
{
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true }
});


/* ================= VIRTUAL FIELD ================= */
/* This helps your frontend logic: item is only 'inStock' if stock > 0 AND manual toggle is true */
productSchema.virtual("inStock").get(function () {
    return this.stock > 0 && this.isAvailable;
});


/* ================= AUTO-UPDATE AVAILABILITY ================= */
/* If stock falls to 0, automatically set isAvailable to false.
   If stock is added, it keeps the previous availability status.
*/
productSchema.pre('save', function(next) {
    if (this.stock <= 0) {
        this.isAvailable = false;
    }
    next();
});


/* ================= EXPORT ================= */
module.exports = mongoose.models.Product || mongoose.model("Product", productSchema);