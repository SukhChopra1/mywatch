const mongoose = require("mongoose");

const couponSchema = new mongoose.Schema({
    code: {
        type: String,
        required: [true, "Coupon code is required"],
        unique: true,
        uppercase: true,
        trim: true,
        minlength: 3,
        maxlength: 20,
        index: true
    },

    description: {
        type: String,
        trim: true,
        default: ""
    },

    discountType: {
        type: String,
        enum: ["percentage", "fixed"],
        required: true,
        default: "percentage"
    },

    discountValue: {
        type: Number,
        required: [true, "Discount value is required"],
        min: 0,
        max: 100
    },

    maxDiscount: {
        type: Number,
        default: null // For percentage discount, set max discount cap
    },

    minOrderValue: {
        type: Number,
        default: 0 // Minimum order value to apply coupon
    },

    usageLimit: {
        total: { type: Number, default: null }, // null = unlimited
        perUser: { type: Number, default: 1 }
    },

    usedCount: {
        type: Number,
        default: 0
    },

    validFrom: {
        type: Date,
        required: true
    },

    validUntil: {
        type: Date,
        required: true
    },

    isActive: {
        type: Boolean,
        default: true
    },

    applicableCategories: [
        {
            type: String
        }
    ],

    applicableProducts: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Product"
        }
    ],

    createdBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    },

    usedBy: [
        {
            user: {
                type: mongoose.Schema.Types.ObjectId,
                ref: "User"
            },
            usedAt: {
                type: Date,
                default: Date.now
            },
            orderValue: Number
        }
    ]

}, {
    timestamps: true
});

/* ================= AUTO INDEX ================= */
couponSchema.index({ validFrom: 1, validUntil: 1 });
couponSchema.index({ isActive: 1 });

/* ================= CHECK IF COUPON IS VALID ================= */
couponSchema.methods.isValid = function() {
    const now = new Date();
    return this.isActive && 
           this.validFrom <= now && 
           this.validUntil >= now &&
           (this.usageLimit.total === null || this.usedCount < this.usageLimit.total);
};

module.exports = mongoose.models.Coupon || mongoose.model("Coupon", couponSchema);
