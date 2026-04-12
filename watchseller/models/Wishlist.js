const mongoose = require("mongoose");

const wishlistSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
        unique: true,
        index: true
    },

    items: [
        {
            product: {
                type: mongoose.Schema.Types.ObjectId,
                ref: "Product",
                required: true
            },

            // ✅ Store product details at time of adding for quick display
            productName: {
                type: String,
                trim: true
            },

            price: {
                type: Number,
                min: 0
            },

            image: {
                type: String,
                default: "https://placehold.co/400x300?text=Watch"
            },

            // ✅ Track when item was added to wishlist
            addedAt: {
                type: Date,
                default: Date.now
            },

            // ✅ Notify if price drops
            originalPrice: {
                type: Number,
                min: 0
            },

            priceDropped: {
                type: Boolean,
                default: false
            }
        }
    ],

    updatedAt: {
        type: Date,
        default: Date.now
    }

}, {
    timestamps: true
});

/* ================= AUTO UPDATE TIMESTAMP ================= */
wishlistSchema.pre("save", function() {
    this.updatedAt = Date.now();
});

/* ================= REMOVE DUPLICATES ================= */
wishlistSchema.methods.removeDuplicate = function() {
    const uniqueProducts = new Set();
    this.items = this.items.filter(item => {
        if (uniqueProducts.has(item.product.toString())) {
            return false;
        }
        uniqueProducts.add(item.product.toString());
        return true;
    });
};

module.exports = mongoose.models.Wishlist || mongoose.model("Wishlist", wishlistSchema);
