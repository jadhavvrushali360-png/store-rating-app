
import React, { useEffect, useState } from "react";
import API from "../services/api";
import "./ratinghistory.css";

function RatingHistory() {
    const [ratings, setRatings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchHistory = async () => {
            try {
                const response = await API.get("/ratings/my-ratings");

                console.log("Frontend API response:", response.data);

                setRatings(
                    Array.isArray(response.data)
                        ? response.data
                        : response.data.ratings || []
                );

            } catch (err) {
                console.error("Rating history error:", err);

                setError(
                    err.response?.data?.message ||
                    "Unable to load rating history"
                );
            } finally {
                setLoading(false);
            }
        };

        fetchHistory();
    }, []);

    if (loading) {
        return (
            <div className="history-loading">
                Loading Rating History...
            </div>
        );
    }

    if (error) {
        return (
            <div className="history-page">
                <div className="history-error">
                    {error}
                </div>
            </div>
        );
    }

    return (
        <div className="history-page">

            <div className="history-header">
                <h1>My Rating History</h1>
                <p>View all the ratings you have submitted.</p>
            </div>

            <div className="history-summary">
                <div className="history-summary-card">
                    <h3>Total Ratings Submitted</h3>
                    <h2>{ratings.length}</h2>
                </div>
            </div>

            {ratings.length === 0 ? (
                <div className="history-empty">
                    <div className="history-empty-icon">⭐</div>
                    <h3>No Ratings Yet</h3>
                    <p>You haven't submitted any ratings yet.</p>
                </div>
            ) : (
                <div className="history-list">

                    {ratings.map((item) => (
                        <div
                            className="history-card"
                            key={item.id}
                        >

                            <div className="history-card-header">
                                <h3>Store ID: {item.store_id}</h3>
                                <span className="history-badge">
                                    Submitted
                                </span>
                            </div>

                            <div className="history-rating">
                                <span>Your Rating</span>
                                <strong>
                                    {item.rating} / 5 ⭐
                                </strong>
                            </div>

                            <div className="history-date">
                                <span>📅</span>
                                Date: {
                                    item.created_at
                                        ? new Date(item.created_at).toLocaleDateString()
                                        : "Date unavailable"
                                }
                            </div>

                        </div>
                    ))}

                </div>
            )}

        </div>
    );
}

export default RatingHistory;

