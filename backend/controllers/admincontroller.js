
const db = require("../db");

// Admin Dashboard
exports.getAdminDashboard = async (req, res) => {
    try {
        const [users] = await db.query(
            "SELECT COUNT(*) AS total_users FROM users"
        );

        const [stores] = await db.query(
            "SELECT COUNT(*) AS total_stores FROM stores"
        );

        const [ratings] = await db.query(
            "SELECT COUNT(*) AS total_ratings FROM ratings"
        );

        res.status(200).json({
            message: "Admin dashboard data",
            total_users: users[0].total_users,
            total_stores: stores[0].total_stores,
            total_ratings: ratings[0].total_ratings
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};
