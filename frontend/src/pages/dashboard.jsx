
import React, { useEffect, useState } from "react";
import API from "../services/api";
import "./dashboard.css";

function Dashboard() {
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [ratings, setRatings] = useState({});

    const user = JSON.parse(localStorage.getItem("user") || "null");
    const role = user?.role;

    // Fetch stores according to user role
    const fetchStores = async () => {
        try {
            setLoading(true);
            setError("");

            const endpoint =
                role === "STORE_OWNER"
                    ? "/stores/owner"
                    : "/stores";

            const response = await API.get(endpoint);

            const stores = response.data.stores;

            setData(Array.isArray(stores) ? stores : []);

        } catch (err) {
            console.error("Fetch stores error:", err);

            setError(
                err.response?.data?.message ||
                "Unable to fetch stores"
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (user && ["ADMIN", "USER", "STORE_OWNER"].includes(role)) {
            fetchStores();
        } else {
            setLoading(false);
        }
    }, []);

    // Submit rating
    const submitRating = async (storeId) => {
        const rating = Number(ratings[storeId]);

        if (!rating || rating < 1 || rating > 5) {
            alert("Please select a rating between 1 and 5");
            return;
        }

        try {
            const response = await API.post("/ratings", {
                store_id: storeId,
                rating: rating
            });

            alert(response.data.message || "Rating submitted successfully!");

            setRatings(prev => ({
                ...prev,
                [storeId]: ""
            }));

            await fetchStores();

        } catch (err) {
            console.error("Submit rating error:", err);

            alert(
                err.response?.data?.message ||
                "Failed to submit rating"
            );
        }
    };

    // Login validation
    if (!user) {
        return (
            <div className="dashboard-container">
                <h2>Please login first</h2>
            </div>
        );
    }

    // Role validation
    if (!["ADMIN", "USER", "STORE_OWNER"].includes(role)) {
        return (
            <div className="dashboard-container">
                <h2>Invalid user role</h2>
            </div>
        );
    }

    // Loading
    if (loading) {
        return (
            <div className="dashboard-container">
                <h2 className="dashboard-loading">
                    Loading dashboard...
                </h2>
            </div>
        );
    }

    // Error
    if (error) {
        return (
            <div className="dashboard-container">
                <h2 className="dashboard-error">{error}</h2>

                <button onClick={fetchStores}>
                    Try Again
                </button>
            </div>
        );
    }

    return (
        <div className="dashboard-container">

            {/* ================= ADMIN DASHBOARD ================= */}

            {role === "ADMIN" && (
                <>
                    <h1>Admin Dashboard</h1>
                    <p>Manage users, stores and ratings.</p>

                    <h2>All Stores</h2>

                    {data.length === 0 ? (
                        <p>No stores available.</p>
                    ) : (
                        data.map(store => (
                            <div className="store-card" key={store.id}>
                                <h2>{store.name}</h2>

                                <p>
                                    <strong>Email:</strong> {store.email}
                                </p>

                                <p>
                                    <strong>Address:</strong> {store.address}
                                </p>

                                <p>
                                    <strong>Average Rating:</strong>{" "}
                                    {Number(store.average_rating || 0).toFixed(1)} / 5
                                </p>

                                <p>
                                    <strong>Total Ratings:</strong>{" "}
                                    {store.total_ratings || 0}
                                </p>
                            </div>
                        ))
                    )}
                </>
            )}

            {/* ================= STORE OWNER DASHBOARD ================= */}

            {role === "STORE_OWNER" && (
                <>
                    <h1>Store Owner Dashboard</h1>
                    <p>View your store performance and ratings.</p>

                    {data.length === 0 ? (
                        <p>No store assigned to your account.</p>
                    ) : (
                        data.map(store => (
                            <div className="store-card" key={store.id}>
                                <h2>{store.name}</h2>

                                <p>
                                    <strong>Email:</strong> {store.email}
                                </p>

                                <p>
                                    <strong>Address:</strong> {store.address}
                                </p>

                                <h3>
                                    Average Rating:{" "}
                                    {Number(store.average_rating || 0).toFixed(1)} / 5
                                </h3>

                                <p>
                                    <strong>Total Ratings:</strong>{" "}
                                    {store.total_ratings || 0}
                                </p>
                            </div>
                        ))
                    )}
                </>
            )}

            {/* ================= NORMAL USER DASHBOARD ================= */}

            {role === "USER" && (
                <>
                    <h1>User Dashboard</h1>
                    <p>Explore stores and submit your ratings.</p>

                    {data.length === 0 ? (
                        <p>No stores available.</p>
                    ) : (
                        data.map(store => (
                            <div className="store-card" key={store.id}>
                                <h2>{store.name}</h2>

                                <p>
                                    <strong>Email:</strong> {store.email}
                                </p>

                                <p>
                                    <strong>Address:</strong> {store.address}
                                </p>

                                <p>
                                    <strong>Average Rating:</strong>{" "}
                                    {Number(store.average_rating || 0).toFixed(1)} / 5
                                </p>

                                <p>
                                    <strong>Total Ratings:</strong>{" "}
                                    {store.total_ratings || 0}
                                </p>

                                <label>Select Rating: </label>

                                <select
                                    value={ratings[store.id] || ""}
                                    onChange={(e) =>
                                        setRatings(prev => ({
                                            ...prev,
                                            [store.id]: e.target.value
                                        }))
                                    }
                                >
                                    <option value="">
                                        Select Rating
                                    </option>

                                    {[1, 2, 3, 4, 5].map(value => (
                                        <option key={value} value={value}>
                                            {value} Star
                                        </option>
                                    ))}
                                </select>

                                <button
                                    onClick={() => submitRating(store.id)}
                                >
                                    Submit Rating
                                </button>
                            </div>
                        ))
                    )}
                </>
            )}

        </div>
    );
}

export default Dashboard;





