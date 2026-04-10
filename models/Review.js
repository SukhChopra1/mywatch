const mongoose = require("mongoose");

const reviewSchema = new mongoose.Schema({
    product: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Product",
        required: true,
        index: true
    },

    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },

    rating: {
        type: Number,
        min: [1, "Rating must be at least 1"],
        max: [5, "Rating cannot exceed 5"],
        required: [true, "Please provide a rating"]
    },

    title: {
        type: String,
        trim: true,
        maxlength: [100, "Title cannot exceed 100 characters"],
        required: [true, "Please provide a review title"]
    },

    comment: {
        type: String,
        trim: true,
        maxlength: [1000, "Review cannot exceed 1000 characters"],
        required: [true, "Please provide a review comment"]
    },

    // ✅ Review helpfulness tracking
    helpful: {
        type: Number,
        default: 0
    },

    notHelpful: {
        type: Number,
        default: 0
    },

    verified: {
        type: Boolean,
        default: false // Set to true if user has purchased this product
    }

}, {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true }
});

// Prevent duplicate reviews from same user on same product
reviewSchema.index({ product: 1, user: 1 }, { unique: true });

/* ================= AUTO UPDATE PRODUCT RATING ================= */
reviewSchema.statics.updateProductRating = async function(productId) {
    const Product = mongoose.model("Product");
    const reviews = await this.find({ product: productId });
    
    if (reviews.length === 0) {
        await Product.findByIdAndUpdate(productId, { rating: 0, reviewCount: 0 });
        return;
    }

    const avgRating = reviews.reduce((sum, rev) => sum + rev.rating, 0) / reviews.length;
    await Product.findByIdAndUpdate(productId, {
        rating: avgRating.toFixed(1),
        reviewCount: reviews.length
    });
};

/* ================= POST HOOKS ================= */
reviewSchema.post("save", async function() {
    await this.constructor.updateProductRating(this.product);
});

reviewSchema.post("findByIdAndDelete", async function() {
    if (this.product) {
        await this.constructor.updateProductRating(this.product);
    }
});

module.exports = mongoose.models.Review || mongoose.model("Review", reviewSchema);
