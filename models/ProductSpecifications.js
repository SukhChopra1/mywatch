const mongoose = require("mongoose");

const productSpecificationsSchema = new mongoose.Schema({
    product: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Product",
        required: true,
        unique: true,
        index: true
    },

    // ✅ CASE DETAILS
    caseMaterial: {
        type: String,
        trim: true,
        default: "Stainless Steel"
    },

    caseSize: {
        type: String,
        trim: true,
        default: "42mm"
    },

    caseThickness: {
        type: String,
        trim: true,
        default: "10mm"
    },

    // ✅ CRYSTAL
    crystal: {
        type: String,
        enum: ["Sapphire", "Mineral", "Acrylic", "Hardlex"],
        default: "Sapphire"
    },

    // ✅ DIAL
    dialColor: {
        type: String,
        trim: true,
        default: "Black"
    },

    dialType: {
        type: String,
        enum: ["Analog", "Digital", "Analog-Digital"],
        default: "Analog"
    },

    // ✅ STRAP/BRACELET
    strapMaterial: {
        type: String,
        trim: true,
        default: "Stainless Steel"
    },

    strapColor: {
        type: String,
        trim: true,
        default: "Silver"
    },

    // ✅ CLASP
    claspType: {
        type: String,
        enum: ["Folding Clasp", "Pin Buckle", "Leather Strap", "Rubber Strap"],
        default: "Folding Clasp"
    },

    // ✅ MOVEMENT
    movement: {
        type: String,
        enum: ["Quartz", "Automatic", "Manual", "Solar"],
        default: "Quartz"
    },

    caliber: {
        type: String,
        trim: true,
        default: "Unknown"
    },

    // ✅ WATER RESISTANCE
    waterResistance: {
        type: String,
        default: "3 ATM (30m)"
    },

    // ✅ FEATURES & COMPLICATIONS
    features: [
        {
            type: String,
            enum: [
                "Chronograph",
                "Date Display",
                "Day/Date",
                "GMT",
                "Alarm",
                "Timer",
                "Dual Time",
                "Stopwatch",
                "Luminous Hands",
                "Screw-Down Crown",
                "Sapphire Crystal",
                "Anti-Reflective Coating"
            ]
        }
    ],

    // ✅ WEIGHT
    weight: {
        type: String,
        trim: true,
        default: "Unknown"
    },

    // ✅ POWER RESERVE
    powerReserve: {
        type: String,
        trim: true,
        default: "Standard"
    },

    // ✅ ADDITIONAL INFO
    warranty: {
        type: String,
        default: "2 Years"
    },

    origin: {
        type: String,
        trim: true,
        default: "Japan"
    }

}, {
    timestamps: true
});

module.exports = mongoose.models.ProductSpecifications || 
        mongoose.model("ProductSpecifications", productSpecificationsSchema);
