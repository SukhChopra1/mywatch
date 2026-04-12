const mongoose = require("mongoose");

const newsletterSchema = new mongoose.Schema({
    email: {
        type: String,
        required: [true, "Email is required"],
        unique: true,
        lowercase: true,
        match: [/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/, "Please provide a valid email"]
    },

    name: {
        type: String,
        trim: true,
        default: "Subscriber"
    },

    status: {
        type: String,
        enum: ["active", "unsubscribed", "bounced"],
        default: "active"
    },

    interests: [
        {
            type: String,
            enum: ["featured_products", "sales", "new_arrivals", "reviews", "tips"]
        }
    ],

    subscriptionDate: {
        type: Date,
        default: Date.now
    },

    lastEmailSent: {
        type: Date
    },

    emailCount: {
        type: Number,
        default: 0
    }

}, {
    timestamps: true
});

/* ================= PREVENT DUPLICATE EMAILS ================= */
newsletterSchema.index({ email: 1 }, { unique: true, sparse: true });

module.exports = mongoose.models.Newsletter || mongoose.model("Newsletter", newsletterSchema);
