const mongoose = require("mongoose");

const invoiceSchema = new mongoose.Schema({
    invoiceNumber: {
        type: String,
        unique: true,
        required: true,
        index: true
    },

    order: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Order",
        required: true
    },

    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },

    items: [
        {
            product: {
                type: mongoose.Schema.Types.ObjectId,
                ref: "Product"
            },
            name: String,
            price: Number,
            quantity: Number,
            discount: { type: Number, default: 0 },
            total: Number
        }
    ],

    subtotal: {
        type: Number,
        required: true
    },

    tax: {
        type: Number,
        required: true
    },

    discount: {
        type: Number,
        default: 0
    },

    totalAmount: {
        type: Number,
        required: true
    },

    paymentMethod: {
        type: String,
        enum: ["COD", "UPI", "Card", "NetBanking"],
        default: "COD"
    },

    paymentStatus: {
        type: String,
        enum: ["Pending", "Completed", "Failed"],
        default: "Pending"
    },

    shippingAddress: {
        name: String,
        email: String,
        phone: String,
        address: String,
        city: String,
        state: String,
        zipCode: String
    },

    trackingNumber: {
        type: String,
        trim: true
    },

    shippingCost: {
        type: Number,
        default: 0
    },

    notes: {
        type: String,
        trim: true
    },

    issueDate: {
        type: Date,
        default: Date.now
    },

    dueDate: {
        type: Date
    },

    status: {
        type: String,
        enum: ["Draft", "Issued", "Sent", "Paid", "Cancelled"],
        default: "Draft"
    }

}, {
    timestamps: true
});

/* ================= AUTO GENERATE INVOICE NUMBER ================= */
invoiceSchema.pre("save", async function(next) {
    if (!this.invoiceNumber) {
        const count = await this.constructor.countDocuments();
        const year = new Date().getFullYear();
        this.invoiceNumber = `INV-${year}-${String(count + 1).padStart(4, "0")}`;
    }
    next();
});

module.exports = mongoose.models.Invoice || mongoose.model("Invoice", invoiceSchema);
