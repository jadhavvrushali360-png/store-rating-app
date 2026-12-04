
const db = require("../db");

// Get all stores
exports.getStores = async (req, res) => {
    try {
        const [stores] = await db.query(`
            SELECT
                s.id,
                s.name,
                s.email,
                s.address,
                COALESCE(AVG(r.rating), 0) AS average_rating,
                COUNT(r.id) AS total_ratings
            FROM stores s
            LEFT JOIN ratings r ON s.id = r.store_id
            GROUP BY s.id, s.name, s.email, s.address
            ORDER BY s.id
        `);

        res.status(200).json({
            message: "Stores fetched successfully",
            stores
        });

    } catch (error) {
        console.error("Get Stores Error:", error);
        res.status(500).json({
            message: "Failed to fetch stores",
            error: error.message
        });
    }
};


// Add new store
exports.addStore = async (req, res) => {
    try {
        const { name, email, address } = req.body;

        if (!name || !email || !address) {
            return res.status(400).json({
                message: "Name, email and address are required"
            });
        }

        const [existingStore] = await db.query(
            "SELECT id FROM stores WHERE email = ?",
            [email]
        );

        if (existingStore.length > 0) {
            return res.status(409).json({
                message: "Store email already exists"
            });
        }

        const [result] = await db.query(
            "INSERT INTO stores (name, email, address) VALUES (?, ?, ?)",
            [name, email, address]
        );

        res.status(201).json({
            message: "Store added successfully",
            storeId: result.insertId
        });

    } catch (error) {
        console.error("Add Store Error:", error);
        res.status(500).json({
            message: "Failed to add store",
            error: error.message
        });
    }
};

// Get logged-in store owner's performance
exports.getOwnerStores = async (req, res) => {
    try {
        console.log("Decoded user:", req.user);
        console.log("Owner ID:", req.user.id);
        const ownerId = req.user.id;

        const [stores] = await db.query(
            `SELECT
                s.id,
                s.name,
                s.email,
                s.address,
                COALESCE(AVG(r.rating), 0) AS average_rating,
                COUNT(r.id) AS total_ratings
            FROM stores s
            LEFT JOIN ratings r ON s.id = r.store_id
            WHERE s.owner_id = ?
            GROUP BY s.id, s.name, s.email, s.address`,
            [ownerId]
        );

        res.status(200).json({
            message: "Owner stores fetched successfully",
            stores
        });

    } catch (error) {
        console.error("Owner Stores Error:", error);

        res.status(500).json({
            message: "Failed to fetch owner stores",
            error: error.message
        });
    }
};



