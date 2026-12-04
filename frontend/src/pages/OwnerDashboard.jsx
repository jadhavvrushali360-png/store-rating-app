
import React, { useEffect, useState } from "react";
import axios from "axios";
import "./ownerdashboard.css";

function OwnerDashboard() {
    const [stores, setStores] = useState([]);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const token = localStorage.getItem("token");

        axios.get("http://localhost:5000/api/stores/owner", {
            headers: {
                Authorization: `Bearer ${token}`
            }
        })
        .then((response) => {
            setStores(response.data.stores || []);
        })
        .catch((error) => {
            console.error(error);
            setError("Failed to load store dashboard");
        })
        .finally(() => {
            setLoading(false);
        });
    }, []);

    if (loading) {
        return (
            <div className="owner-loading">
                Loading Store Owner Dashboard...
            </div>
        );
    }

    return (
        <div className="owner-page">

            <div className="owner-header">
                <h2>Store Owner Dashboard</h2>
                <p>Monitor your store performance and ratings.</p>
            </div>

            {error && (
                <div className="owner-error">
                    {error}
                </div>
            )}

            {!error && stores.length === 0 && (
                <div className="owner-empty">
                    <h3>No Stores Found</h3>
                    <p>No stores assigned to your account.</p>
                </div>
            )}

            {!error && stores.length > 0 && (
                <>
                    <div className="owner-summary">
                        <div className="owner-summary-card">
                            <h3>Total Stores</h3>
                            <h2>{stores.length}</h2>
                        </div>

                        <div className="owner-summary-card">
                            <h3>Total Ratings</h3>
                            <h2>
                                {stores.reduce(
                                    (total, store) =>
                                        total + Number(store.total_ratings || 0),
                                    0
                                )}
                            </h2>
                        </div>

                        <div className="owner-summary-card">
                            <h3>Average Rating</h3>
                            <h2>
                                {(
                                    stores.reduce(
                                        (total, store) =>
                                            total + Number(store.average_rating || 0),
                                        0
                                    ) / stores.length
                                ).toFixed(1)} / 5
                            </h2>
                        </div>
                    </div>

                    <h3 className="owner-section-title">
                        My Stores
                    </h3>

                    <div className="owner-store-grid">

                        {stores.map((store) => (
                            <div
                                className="owner-store-card"
                                key={store.id}
                            >
                                <div className="owner-store-icon">
                                    🏪
                                </div>

                                <h3>{store.name}</h3>

                                <p>
                                    <strong>Email:</strong> {store.email}
                                </p>

                                <p>
                                    <strong>Address:</strong> {store.address}
                                </p>

                                <div className="owner-rating">
                                    <span>⭐ Average Rating</span>
                                    <strong>
                                        {Number(store.average_rating || 0).toFixed(1)} / 5
                                    </strong>
                                </div>

                                <div className="owner-rating-count">
                                    Total Ratings: {store.total_ratings || 0}
                                </div>

                            </div>
                        ))}

                    </div>
                </>
            )}

        </div>
    );
}

export default OwnerDashboard;

