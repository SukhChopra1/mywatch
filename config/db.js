const mongoose = require("mongoose");

let dbConnected = false;

const connectDB = async () => {
  try {
    const uri = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/watchSeller";
    const conn = await mongoose.connect(uri);

    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
    dbConnected = true;
  } catch (error) {
    console.error("❌ Connection Failed:", error.message);
    console.warn("⚠️ MongoDB unavailable. Running in degraded mode.");
    dbConnected = false;
    return false;
  }
};

module.exports = { connectDB, dbConnected };

