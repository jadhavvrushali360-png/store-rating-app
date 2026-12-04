
const db = require("../db");

// Submit or update a rating
exports.submitRating = async (req, res) => {
    try {
        const { store_id, rating } = req.body;
        const user_id = req.user.id;

        // Validate rating
        if (
            !store_id ||
            !Number.isInteger(rating) ||
            rating < 1 ||
            rating > 5
        ) {
            return res.status(400).json({
                message: "Rating must be an integer between 1 and 5"
            });
        }

        // Check whether store exists
        const [stores] = await db.query(
            "SELECT id FROM stores WHERE id = ?",
            [store_id]
        );

        if (stores.length === 0) {
            return res.status(404).json({
                message: "Store not found"
            });
        }

        // Check existing rating
        const [existing] = await db.query(
            "SELECT id FROM ratings WHERE user_id = ? AND store_id = ?",
            [user_id, store_id]
        );

        // Update existing rating
        if (existing.length > 0) {
            await db.query(
                `UPDATE ratings
                 SET rating = ?
                 WHERE user_id = ? AND store_id = ?`,
                [rating, user_id, store_id]
            );

            return res.json({
                message: "Rating updated successfully"
            });
        }

        // Insert new rating
        await db.query(
            `INSERT INTO ratings
             (user_id, store_id, rating)
             VALUES (?, ?, ?)`,
            [user_id, store_id, rating]
        );

        res.status(201).json({
            message: "Rating submitted successfully"
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: error.message
        });
    }
};


// Get rating history of logged-in user
exports.getMyRatings = async (req, res) => {
    try {
        const user_id = req.user.id;

        const [ratings] = await db.query(
            `SELECT *
             FROM ratings
             WHERE user_id = ?`,
            [user_id]
        );

        console.log("Ratings fetched:", ratings);

        res.json(ratings);

    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: error.message
        });
    }
};