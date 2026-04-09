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
        name: "Classic Steel Watch",
        price: 7499,
        image: "https://placehold.co/400x300?text=Classic+Steel+Watch",
        category: "classic",
        description: "A timeless stainless steel watch built for everyday elegance.",
        stock: 20
    },
    {
        name: "Minimalist Leather Watch",
        price: 6599,
        image: "https://placehold.co/400x300?text=Minimalist+Leather+Watch",
        category: "classic",
        description: "Slim design with a premium leather strap for a clean, modern look.",
        stock: 15
    },
    {
        name: "Sport Chronograph",
        price: 9999,
        image: "https://placehold.co/400x300?text=Sport+Chronograph",
        category: "sport",
        description: "A rugged chronograph loaded with stopwatch and tachymeter features.",
        stock: 12
    },
    {
        name: "Diver's Automatic Watch",
        price: 12999,
        image: "https://placehold.co/400x300?text=Diver%27s+Automatic+Watch",
        category: "sport",
        description: "Water-resistant automatic watch designed for deep-sea adventures.",
        stock: 8
    },
    {
        name: "Smart Watch Pro",
        price: 16999,
        image: "https://placehold.co/400x300?text=Smart+Watch+Pro",
        category: "smartwatch",
        description: "Premium smartwatch with health tracking, notifications, and GPS.",
        stock: 18
    },
    {
        name: "Luxury Gold Watch",
        price: 24999,
        image: "https://placehold.co/400x300?text=Luxury+Gold+Watch",
        category: "luxury",
        description: "An elegant gold-tone watch crafted for luxury and formal wear.",
        stock: 5
    },
    {
        name: "Pilot GMT Watch",
        price: 13999,
        image: "https://placehold.co/400x300?text=Pilot+GMT+Watch",
        category: "elegant",
        description: "A pilot-inspired GMT watch with dual timezone support.",
        stock: 10
    },
    {
        name: "Rose Gold Mesh Watch",
        price: 11999,
        image: "https://placehold.co/400x300?text=Rose+Gold+Mesh+Watch",
        category: "luxury",
        description: "A sleek rose gold watch with a fine mesh bracelet and modern dial.",
        stock: 6
    },
    {
        name: "Vintage Leather Watch",
        price: 8999,
        image: "https://placehold.co/400x300?text=Vintage+Leather+Watch",
        category: "vintage",
        description: "Classic vintage styling with a distressed leather strap.",
        stock: 9
    },
    {
        name: "Solar Powered Watch",
        price: 7999,
        image: "https://placehold.co/400x300?text=Solar+Powered+Watch",
        category: "sport",
        description: "Eco-friendly solar charging with a sporty, durable case.",
        stock: 14
    },
    {
        name: "Ceramic Bezel Watch",
        price: 14999,
        image: "https://placehold.co/400x300?text=Ceramic+Bezel+Watch",
        category: "luxury",
        description: "Premium ceramic bezel paired with a high-precision movement.",
        stock: 7
    },
    {
        name: "Hybrid Smartwatch",
        price: 10999,
        image: "https://placehold.co/400x300?text=Hybrid+Smartwatch",
        category: "smartwatch",
        description: "A hybrid watch with analog style and connected smart features.",
        stock: 11
    },
    {
        name: "Field Tough Watch",
        price: 6999,
        image: "https://placehold.co/400x300?text=Field+Tough+Watch",
        category: "sport",
        description: "Durable field watch built to withstand adventure and outdoor use.",
        stock: 16
    },
    {
        name: "Skeleton Mechanical Watch",
        price: 17999,
        image: "https://placehold.co/400x300?text=Skeleton+Mechanical+Watch",
        category: "luxury",
        description: "Intricate skeleton movement visible through a transparent dial.",
        stock: 4
    },
    {
        name: "Aviator Classic Watch",
        price: 9399,
        image: "https://placehold.co/400x300?text=Aviator+Classic+Watch",
        category: "classic",
        description: "A refined aviator watch with bold numerals and timeless appeal.",
        stock: 13
    },
    {
        name: "Bracelet Automatic Watch",
        price: 15999,
        image: "https://placehold.co/400x300?text=Bracelet+Automatic+Watch",
        category: "elegant",
        description: "Automatic movement with a polished bracelet for premium style.",
        stock: 8
    },
    {
        name: "Minimal Quartz Watch",
        price: 5499,
        image: "https://placehold.co/400x300?text=Minimal+Quartz+Watch",
        category: "classic",
        description: "A simple and elegant quartz watch for everyday wear.",
        stock: 20
    },
    {
        name: "Sports Pulse Watch",
        price: 12999,
        image: "https://placehold.co/400x300?text=Sports+Pulse+Watch",
        category: "smartwatch",
        description: "Fitness-ready smartwatch with pulse tracking and alerts.",
        stock: 10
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