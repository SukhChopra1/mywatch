/* ================= ENVIRONMENT ================= */
require("dotenv").config();

/* ================= IMPORTS ================= */
const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const path = require("path");
const morgan = require("morgan");
const cookieParser = require("cookie-parser");
const session = require("express-session");

let MongoStore = require("connect-mongo");
if (typeof MongoStore !== "function" && MongoStore.default) {
    MongoStore = MongoStore.default;
}

const { connectDB, dbConnected } = require("./config/db");
const { checkAuth } = require("./controllers/authcontroller");

/* ================= APP & SERVER INIT ================= */
const app = express();
const server = http.createServer(app);
const io = new Server(server);

// FIX: If 3000 is blocked, try 3001 or use the ENV file
const PORT = process.env.PORT || 3001; 

/* ================= DATABASE ================= */
connectDB();

/* ================= VIEW ENGINE ================= */
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

/* ================= GLOBAL MIDDLEWARE ================= */
app.set("trust proxy", 1); 
app.use(morgan("dev"));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

/* ================= STATIC FILES ================= */
app.use(express.static(path.join(__dirname, "public")));
app.use("/uploads", express.static(path.join(__dirname, "public/uploads")));

/* ================= SESSION WITH DB FALLBACK ================= */
let sessionStore;
// Check if DB is actually connected before choosing store
if (dbConnected && process.env.MONGO_URI) {
    console.log("✅ Using MongoDB session store");
    sessionStore = MongoStore.create({
        mongoUrl: process.env.MONGO_URI,
        collectionName: "sessions",
        ttl: 14 * 24 * 60 * 60 
    });
} else {
    console.warn("⚠️ MongoDB unavailable - using MemoryStore (Sessions will reset on restart)");
    const MemoryStore = require('memorystore')(session);
    sessionStore = new MemoryStore({
        checkPeriod: 86400000, 
        maxAge: 86400000
    });
}

app.use(session({
    secret: process.env.SESSION_SECRET || "watch_seller_secret_key",
    resave: false,
    saveUninitialized: false,
    store: sessionStore,
    cookie: {
        maxAge: 1000 * 60 * 60 * 24,
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: process.env.NODE_ENV === "production" ? "none" : "lax"
    }
}));


/* ================= SOCKET.IO ================= */
app.set("socketio", io);

io.on("connection", (socket) => {
    socket.on("join", (userId) => {
        if (userId) {
            socket.join(userId);
            console.log(`User connected: ${userId}`);
        }
    });

    socket.on("disconnect", () => {
        console.log("User disconnected");
    });
});

/* ================= AUTH ================= */
app.use(checkAuth);

/* ================= GLOBAL VARIABLES ================= */
app.use((req, res, next) => {
    if (!req.session.cart) {
        req.session.cart = [];
    }

    res.locals.session = req.session;
    res.locals.user = req.user || null;
    res.locals.cartCount = req.session.cart.length;

    next();
});

/* ================= ROUTES ================= */
app.use("/", require("./routes/authroutes"));
app.use("/support", require("./routes/supportroutes"));
app.use("/products", require("./routes/productRoutes"));
app.use("/admin", require("./routes/adminroute"));
app.use("/cart", require("./routes/cartRoutes"));

// Redirect root to products if not handled by authroutes
app.get("/", (req, res) => res.redirect("/products"));

/* ================= ERROR HANDLING ================= */
app.use((req, res) => {
    res.status(404).render("error", { message: "Page Not Found" });
});

app.use((err, req, res, next) => {
    console.error("❌ Server Error:", err);
    res.status(500).render("error", { message: "Something went wrong!" });
});

/* ================= SERVER START ================= */
// Error handling for the server listener
server.listen(PORT, () => {
    console.log(`✅ Server running at http://localhost:${PORT}`);
}).on('error', (err) => {
    if (err.code === 'EADDRINUSE') {
        console.error(`❌ Port ${PORT} is busy. Run 'taskkill //F //IM node.exe' or change the PORT in app.js`);
        process.exit(1);
    } else {
        console.error(err);
    }
});