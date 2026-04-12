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

            addedAt: {
                type: Date,
                default: Date.now
            },

            notificationSent: {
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

wishlistSchema.pre("save", function() {
    this.updatedAt = Date.now();
});

module.exports = mongoose.models.Wishlist || mongoose.model("Wishlist", wishlistSchema);
