
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

// Home route
app.get("/", (req, res) => {
    res.send("Store Rating API is running");
});

// Import routes
const authRoutes = require("./routes/authroutes");
const storeRoutes = require("./routes/storeroutes");
const ratingRoutes = require("./routes/ratingroutes");
const ownerRoutes = require("./routes/ownroutes");
const adminRoutes = require("./routes/adminroutes");

// Register routes
app.use("/api/auth", authRoutes);
app.use("/api/stores", storeRoutes);
app.use("/api/ratings", ratingRoutes);
app.use("/api/owner", ownerRoutes);
app.use("/api/admin", adminRoutes);

// Start server LAST
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
