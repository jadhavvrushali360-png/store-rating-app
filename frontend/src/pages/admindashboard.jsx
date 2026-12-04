
import React, { useEffect, useState } from "react";
import API from "../services/api";
import "./admindashboard.css";

function AdminDashboard() {
    const [dashboard, setDashboard] = useState({
        total_users: 0,
        total_stores: 0,
        total_ratings: 0
    });

    const [error, setError] = useState("");
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchDashboard = async () => {
            try {
                const response = await API.get("/admin/dashboard");

                setDashboard(response.data);
                setError("");

            } catch (err) {
                setError(
                    err.response?.data?.message ||
                    "Unable to load admin dashboard"
                );
            } finally {
                setLoading(false);
            }
        };

        fetchDashboard();
    }, []);

    if (loading) {
        return (
            <div className="admin-loading">
                Loading Admin Dashboard...
            </div>
        );
    }

    return (
        <div className="admin-page">

            <div className="admin-header">
                <h2>Admin Dashboard</h2>
                <p>Welcome, Administrator!</p>
            </div>

            {error && (
                <div className="admin-error">
                    {error}
                </div>
            )}

            <div className="admin-dashboard-grid">

                <div className="admin-stat-card users-card">
                    <div className="admin-card-icon">👥</div>
                    <h3>Total Users</h3>
                    <h2>{dashboard.total_users}</h2>
                    <p>Registered users</p>
                </div>

                <div className="admin-stat-card stores-card">
                    <div className="admin-card-icon">🏪</div>
                    <h3>Total Stores</h3>
                    <h2>{dashboard.total_stores}</h2>
                    <p>Registered stores</p>
                </div>

                <div className="admin-stat-card ratings-card">
                    <div className="admin-card-icon">⭐</div>
                    <h3>Total Ratings</h3>
                    <h2>{dashboard.total_ratings}</h2>
                    <p>Ratings submitted</p>
                </div>

            </div>

        </div>
    );
}

export default AdminDashboard;




