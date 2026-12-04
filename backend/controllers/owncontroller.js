
const db = require("../db");

// Store Owner Dashboard
exports.getOwnerDashboard = async (req, res) => {
    try {
        const ownerId = req.user.id;

        const [stores] = await db.query(
            `SELECT 
                s.id,
                s.name,
                COUNT(r.id) AS total_ratings,
                COALESCE(AVG(r.rating), 0) AS average_rating
             FROM stores s
             LEFT JOIN ratings r ON s.id = r.store_id
             WHERE s.owner_id = ?
             GROUP BY s.id, s.name`,
            [ownerId]
        );

        res.status(200).json({
            message: "Owner dashboard data",
            stores
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};
