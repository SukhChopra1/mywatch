const mongoose = require("mongoose");

const analyticsSchema = new mongoose.Schema({
    date: {
        type: Date,
        required: true,
        index: true
    },

    dailyMetrics: {
        totalOrders: { type: Number, default: 0 },
        totalRevenue: { type: Number, default: 0 },
        totalItems: { type: Number, default: 0 },
        newUsers: { type: Number, default: 0 },
        pageSessions: { type: Number, default: 0 }
    },

    productMetrics: [
        {
            product: {
                type: mongoose.Schema.Types.ObjectId,
                ref: "Product"
            },
            productName: String,
            views: { type: Number, default: 0 },
            addedToCart: { type: Number, default: 0 },
            sold: { type: Number, default: 0 },
            revenue: { type: Number, default: 0 },
            conversionRate: { type: Number, default: 0 }
        }
    ],

    categoryMetrics: [
        {
            category: String,
            orders: { type: Number, default: 0 },
            revenue: { type: Number, default: 0 },
            itemsSold: { type: Number, default: 0 }
        }
    ],

    paymentMethods: [
        {
            method: String,
            count: { type: Number, default: 0 },
            amount: { type: Number, default: 0 }
        }
    ],

    topProducts: [
        {
            product: {
                type: mongoose.Schema.Types.ObjectId,
                ref: "Product"
            },
            name: String,
            sales: Number,
            revenue: Number,
            rank: Number
        }
    ],

    customerMetrics: {
        totalCustomers: { type: Number, default: 0 },
        returningCustomers: { type: Number, default: 0 },
        averageOrderValue: { type: Number, default: 0 }
    }

}, {
    timestamps: true
});

/* ================= AUTO INDEX FOR PERFORMANCE ================= */
analyticsSchema.index({ date: -1 });
analyticsSchema.index({ "productMetrics.product": 1 });

module.exports = mongoose.models.Analytics || mongoose.model("Analytics", analyticsSchema);
