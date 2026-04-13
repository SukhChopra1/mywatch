const dotenv = require('dotenv');
// 1. Explicitly point to the .env file in the root directory
dotenv.config({ path: './.env' }); 

const mongoose = require('mongoose');
const Product = require('../models/product');

// 2. Use process.env.MONGO_URI, fallback to local if not set
const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/watchSeller";

if (!process.env.MONGO_URI) {
    console.warn("⚠️ MONGO_URI not defined; using local MongoDB fallback.");
}

const watchItems = [
    {
        name: "Elegance Pro Chronograph",
        price: 12999,
        originalPrice: 15999,
        discount: 18,
        image: "https://images.unsplash.com/photo-1523170335684-f042fb126b1f?w=500",
        category: "luxury",
        description: "Premium stainless steel chronograph watch with sapphire crystal and date display.",
        brand: "Elegance",
        material: "Stainless Steel",
        movement: "Automatic",
        waterResistance: "10 ATM (100m)",
        caseSize: "42mm",
        warranty: "3 Years",
        rating: 4.8,
        reviewCount: 156,
        stock: 15
    },
    {
        name: "Classic Heritage Automatic",
        price: 8999,
        originalPrice: 10999,
        discount: 18,
        image: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=500",
        category: "classic",
        description: "Timeless automatic watch with leather strap, perfect for daily wear.",
        brand: "Heritage",
        material: "Stainless Steel",
        movement: "Automatic",
        waterResistance: "5 ATM (50m)",
        caseSize: "40mm",
        warranty: "2 Years",
        rating: 4.6,
        reviewCount: 98,
        stock: 20
    },
    {
        name: "SportX Multi-Function",
        price: 6999,
        originalPrice: 8499,
        discount: 18,
        image: "https://images.unsplash.com/photo-1524678606370-a47ad25cb82a?w=500",
        category: "sport",
        description: "Multi-function sports watch with chronograph and compass features.",
        brand: "SportX",
        material: "Titanium",
        movement: "Quartz",
        waterResistance: "20 ATM (200m)",
        caseSize: "44mm",
        warranty: "2 Years",
        rating: 4.7,
        reviewCount: 134,
        stock: 25
    },
    {
        name: "UltraThink Smartwatch Elite",
        price: 19999,
        originalPrice: 24999,
        discount: 20,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500",
        category: "smartwatch",
        description: "Premium smartwatch with health monitoring, GPS, and 7-day battery.",
        brand: "UltraThink",
        material: "Aluminum",
        movement: "Smartwatch",
        waterResistance: "5 ATM (50m)",
        caseSize: "40mm",
        warranty: "1 Year",
        rating: 4.9,
        reviewCount: 267,
        stock: 10
    },
    {
        name: "Vintage Gold Hand-Wind",
        price: 11999,
        originalPrice: 13999,
        discount: 14,
        image: "https://images.unsplash.com/photo-1579836343347-5f39ee169da7?w=500",
        category: "vintage",
        description: "Authentic vintage-inspired gold watch with manual winding.",
        brand: "Vintage Classics",
        material: "Gold",
        movement: "Manual",
        waterResistance: "3 ATM (30m)",
        caseSize: "36mm",
        warranty: "2 Years",
        rating: 4.5,
        reviewCount: 67,
        stock: 8
    },
    {
        name: "Elegant Rose Gold Dress",
        price: 14999,
        originalPrice: 18999,
        discount: 21,
        image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=500",
        category: "elegant",
        description: "Sophisticated rose gold dress watch perfect for formal occasions.",
        brand: "Elegance",
        material: "Rose Gold",
        movement: "Quartz",
        waterResistance: "3 ATM (30m)",
        caseSize: "38mm",
        warranty: "2 Years",
        rating: 4.8,
        reviewCount: 142,
        stock: 12
    },
    {
        name: "PowerTrack Dive Master",
        price: 16999,
        originalPrice: 21999,
        discount: 23,
        image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=500",
        category: "sport",
        description: "Professional dive watch with 300m water resistance and helium escape valve.",
        brand: "PowerTrack",
        material: "Stainless Steel",
        movement: "Automatic",
        waterResistance: "30 ATM (300m)",
        caseSize: "44mm",
        warranty: "3 Years",
        rating: 4.9,
        reviewCount: 189,
        stock: 7
    },
    {
        name: "Classic Minimalist Quartz",
        price: 3999,
        originalPrice: 4999,
        discount: 20,
        image: "https://images.unsplash.com/photo-1610271340738-f049cd451733?w=500",
        category: "classic",
        description: "Minimalist design with clean dial and precision quartz movement.",
        brand: "Simple Time",
        material: "Stainless Steel",
        movement: "Quartz",
        waterResistance: "3 ATM (30m)",
        caseSize: "36mm",
        warranty: "1 Year",
        rating: 4.4,
        reviewCount: 89,
        stock: 30
    },
    {
        name: "Sky Navigator GMT",
        price: 9999,
        originalPrice: 12499,
        discount: 20,
        image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=500",
        category: "luxury",
        description: "GMT watch ideal for frequent travelers with dual time zones.",
        brand: "Sky Navigator",
        material: "Stainless Steel",
        movement: "Automatic",
        waterResistance: "10 ATM (100m)",
        caseSize: "41mm",
        warranty: "2 Years",
        rating: 4.7,
        reviewCount: 112,
        stock: 14
    },
    {
        name: "Solar Tech Adventure",
        price: 7999,
        originalPrice: 9999,
        discount: 20,
        image: "https://images.unsplash.com/photo-1591123120562-40c83a1f4b0f?w=500",
        category: "sport",
        description: "Eco-friendly solar-powered watch perfect for outdoor adventures.",
        brand: "Solar Tech",
        material: "Titanium",
        movement: "Solar",
        waterResistance: "10 ATM (100m)",
        caseSize: "43mm",
        warranty: "3 Years",
        rating: 4.6,
        reviewCount: 123,
        stock: 18
    },
    {
        name: "Retro Ceramic Bezel",
        price: 13999,
        originalPrice: 17999,
        discount: 22,
        image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500",
        category: "vintage",
        description: "Retro-inspired watch with ceramic bezel and exhibition caseback.",
        brand: "Retro Classics",
        material: "Ceramic",
        movement: "Automatic",
        waterResistance: "10 ATM (100m)",
        caseSize: "42mm",
        warranty: "3 Years",
        rating: 4.8,
        reviewCount: 176,
        stock: 11
    },
    {
        name: "Smart Fitness Tracker Watch",
        price: 9999,
        originalPrice: 12999,
        discount: 23,
        image: "https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=500",
        category: "smartwatch",
        description: "Advanced fitness smartwatch with 50+ sport modes and health tracking.",
        brand: "FitWatch",
        material: "Plastic",
        movement: "Smartwatch",
        waterResistance: "5 ATM (50m)",
        caseSize: "42mm",
        warranty: "1 Year",
        rating: 4.7,
        reviewCount: 198,
        stock: 22
    },
    {
        name: "Luxury Perpetual Calendar",
        price: 34999,
        originalPrice: 44999,
        discount: 22,
        image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=500",
        category: "luxury",
        description: "Premium luxury watch with perpetual calendar and moon phase.",
        brand: "Luxor",
        material: "Gold",
        movement: "Automatic",
        waterResistance: "5 ATM (50m)",
        caseSize: "40mm",
        warranty: "5 Years",
        rating: 4.9,
        reviewCount: 45,
        stock: 3
    },
    {
        name: "Pilot Chronograph Pro",
        price: 11999,
        originalPrice: 15999,
        discount: 25,
        image: "https://images.unsplash.com/photo-1523170335684-f042fb126b1f?w=500",
        category: "elegant",
        description: "Professional pilot chronograph with tachymeter and hour recorder.",
        brand: "AviationElite",
        material: "Stainless Steel",
        movement: "Automatic",
        waterResistance: "10 ATM (100m)",
        caseSize: "42mm",
        warranty: "2 Years",
        rating: 4.8,
        reviewCount: 145,
        stock: 9
    },
    {
        name: "Minimal Leather Strap",
        price: 4999,
        originalPrice: 6499,
        discount: 23,
        image: "https://images.unsplash.com/photo-1587836374828-4dbafa186287?w=500",
        category: "classic",
        description: "Elegant minimal watch with premium Italian leather strap.",
        brand: "LeatherCraft",
        material: "Leather",
        movement: "Quartz",
        waterResistance: "3 ATM (30m)",
        caseSize: "38mm",
        warranty: "1 Year",
        rating: 4.5,
        reviewCount: 76,
        stock: 28
    },
    {
        name: "Pro Deep Sea Diver",
        price: 24999,
        originalPrice: 32999,
        discount: 24,
        image: "https://images.unsplash.com/photo-1511591437281-460bfbe1220a?w=500",
        category: "sport",
        description: "Professional grade deep sea diver watch rated for 500m depth.",
        brand: "OceanMaster",
        material: "Titanium",
        movement: "Automatic",
        waterResistance: "50 ATM (500m)",
        caseSize: "45mm",
        warranty: "5 Years",
        rating: 4.9,
        reviewCount: 89,
        stock: 5
    },
    {
        name: "Fashion Rose Quartz",
        price: 3499,
        originalPrice: 4999,
        discount: 30,
        image: "https://images.unsplash.com/photo-1535056n2325-47ad259b76d9?w=500",
        category: "elegant",
        description: "Fashionable rose gold quartz watch with leather band.",
        brand: "FashionTime",
        material: "Rose Gold",
        movement: "Quartz",
        waterResistance: "3 ATM (30m)",
        caseSize: "36mm",
        warranty: "1 Year",
        rating: 4.3,
        reviewCount: 56,
        stock: 32
    },
    {
        name: "Vintage Moon Phase",
        price: 18999,
        originalPrice: 24999,
        discount: 24,
        image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=500",
        category: "vintage",
        description: "Beautiful vintage-style watch with moon phase complication.",
        brand: "Celestial",
        material: "Gold",
        movement: "Automatic",
        waterResistance: "3 ATM (30m)",
        caseSize: "40mm",
        warranty: "3 Years",
        rating: 4.8,
        reviewCount: 107,
        stock: 6
    }
];


const seedDB = async () => {
    try {
        // 3. Validation: Ensure the URI is actually loaded
        if (!MONGO_URI) {
            throw new Error("MONGO_URI is undefined. Check your .env file and path.");
        }

        await mongoose.connect(MONGO_URI);
        console.log("Connected to MongoDB Atlas ✅");

        await Product.deleteMany({});
        console.log("Old products cleared 🗑️");

        await Product.insertMany(watchItems);
        console.log("Database Seeded Successfully 🥣");

        await mongoose.connection.close();
        process.exit(0); // 4. Clean exit
    } catch (error) {
        console.error("Error seeding database ❌:", error);
        process.exit(1); // 5. Error exit
    }
};

seedDB();