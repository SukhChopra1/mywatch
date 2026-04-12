const mongoose = require("mongoose");

const storeInfoSchema = new mongoose.Schema({
    storeName: {
        type: String,
        default: "Watch Seller",
        trim: true
    },

    ownerName: {
        type: String,
        default: "Sukhvinder Chopra",
        trim: true
    },

    email: {
        type: String,
        default: "sukhvinder@watchseller.com",
        lowercase: true
    },

    phone: {
        type: String,
        default: "+91 8506-880-555",
        trim: true
    },

    address: {
        street: { type: String, default: "" },
        city: { type: String, default: "" },
        state: { type: String, default: "" },
        zipCode: { type: String, default: "" },
        country: { type: String, default: "India" }
    },

    businessDetails: {
        gst: { type: String, trim: true },
        pan: { type: String, trim: true },
        registrationNo: { type: String, trim: true }
    },

    bankDetails: {
        accountHolder: { type: String, trim: true },
        accountNumber: { type: String, trim: true },
        ifscCode: { type: String, trim: true },
        bankName: { type: String, trim: true }
    },

    socialLinks: {
        facebook: { type: String, trim: true },
        instagram: { type: String, trim: true },
        twitter: { type: String, trim: true },
        linkedin: { type: String, trim: true }
    },

    policies: {
        returnPolicy: {
            type: String,
            default: "7 days return policy from purchase date"
        },
        shippingPolicy: {
            type: String,
            default: "Free shipping on orders above ₹500"
        },
        warrantyPolicy: {
            type: String,
            default: "Each watch comes with manufacturer warranty"
        }
    },

    operatingHours: {
        monday: { type: String, default: "9:00 AM - 8:00 PM" },
        tuesday: { type: String, default: "9:00 AM - 8:00 PM" },
        wednesday: { type: String, default: "9:00 AM - 8:00 PM" },
        thursday: { type: String, default: "9:00 AM - 8:00 PM" },
        friday: { type: String, default: "9:00 AM - 8:00 PM" },
        saturday: { type: String, default: "9:00 AM - 8:00 PM" },
        sunday: { type: String, default: "Closed" }
    },

    currency: {
        type: String,
        default: "INR"
    },

    taxRate: {
        type: Number,
        default: 5, // GST
        min: 0,
        max: 100
    }

}, {
    timestamps: true,
    strict: false
});

module.exports = mongoose.models.StoreInfo || mongoose.model("StoreInfo", storeInfoSchema);
