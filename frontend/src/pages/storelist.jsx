
import React, { useEffect, useState } from "react";
import API from "../services/api";

function StoreList() {
    const [stores, setStores] = useState([]);
    const [ratings, setRatings] = useState({});
    const [message, setMessage] = useState("");

    const fetchStores = async () => {
        try {
            const response = await API.get("/stores");
            setStores(response.data.stores);
        } catch (error) {
            setMessage("Failed to load stores");
        }
    };

    useEffect(() => {
        fetchStores();
    }, []);

    const submitRating = async (storeId) => {
        try {
            await API.post("/ratings", {
                store_id: storeId,
                rating: Number(ratings[storeId])
            });

            setMessage("Rating submitted successfully!");
            fetchStores();
        } catch (error) {
            setMessage(
                error.response?.data?.message || "Rating submission failed"
            );
        }
    };

    return (
        <div>
            <h2>Available Stores</h2>

            {message && <p>{message}</p>}

            {stores.map((store) => (
                <div key={store.id}>
                    <h3>{store.name}</h3>
                    <p>{store.address}</p>

                    <p>
                        Average Rating:{" "}
                        {Number(store.average_rating).toFixed(1)}
                    </p>

                    <p>Total Ratings: {store.total_ratings}</p>

                    <select
                        value={ratings[store.id] || ""}
                        onChange={(e) =>
                            setRatings({
                                ...ratings,
                                [store.id]: e.target.value
                            })
                        }
                    >
                        <option value="">Select Rating</option>
                        {[1, 2, 3, 4, 5].map((value) => (
                            <option key={value} value={value}>
                                {value} Star
                            </option>
                        ))}
                    </select>

                    <button onClick={() => submitRating(store.id)}>
                        Submit Rating
                    </button>
                </div>
            ))}
        </div>
    );
}

export default StoreList;
