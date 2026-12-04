
import React from "react";
import "./App.css";

import {
    BrowserRouter,
    Routes,
    Route,
    Link,
    useNavigate
} from "react-router-dom";

import Login from "./pages/login";
import Register from "./pages/register";
import Dashboard from "./pages/dashboard";
import StoreList from "./pages/storelist";
import RatingHistory from "./pages/ratinghistory";
import OwnerDashboard from "./pages/OwnerDashboard.jsx";
import AdminDashboard from "./pages/admindashboard";
import ProtectedRoute from "./componenets/protectedroute";


function Navigation() {
    const navigate = useNavigate();

    const token = localStorage.getItem("token");

    const user = JSON.parse(
        localStorage.getItem("user") || "null"
    );

    const role = user?.role;

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");

        navigate("/", { replace: true });
    };

    return (
        <nav className="navbar">

            <div className="navbar-links">

                {!token && (
                    <>
                        <Link to="/">Login</Link>
                        <Link to="/register">Register</Link>
                    </>
                )}

                {token && (
                    <>
                        {/* USER Navigation */}
                        {role === "USER" && (
                            <>
                                <Link to="/register">Register</Link>
                                <Link to="/dashboard">Dashboard</Link>
                                <Link to="/stores">Stores</Link>
                                <Link to="/rating-history">
                                    Rating History
                                </Link>
                            </>
                        )}

                        {/* STORE OWNER Navigation */}
                        {role === "STORE_OWNER" && (
                            <>
                                <Link to="/owner-dashboard">
                                    Owner Dashboard
                                </Link>
                            </>
                        )}

                        {/* ADMIN Navigation */}
                        {role === "ADMIN" && (
                            <>
                                <Link to="/admin-dashboard">
                                    Admin Dashboard
                                </Link>
                            </>
                        )}

                        <button
                            className="logout-btn"
                            onClick={handleLogout}
                        >
                            Logout
                        </button>
                    </>
                )}

            </div>

        </nav>
    );
}


function App() {
    return (
        <BrowserRouter>

            <Navigation />

            <Routes>

                {/* Login */}
                <Route
                    path="/"
                    element={<Login />}
                />

                {/* Register */}
                <Route
                    path="/register"
                    element={<Register />}
                />

                {/* USER Dashboard */}
                <Route
                    path="/dashboard"
                    element={
                        <ProtectedRoute allowedRoles={["USER"]}>
                            <Dashboard />
                        </ProtectedRoute>
                    }
                />

                {/* Store List */}
                <Route
                    path="/stores"
                    element={
                        <ProtectedRoute allowedRoles={["USER"]}>
                            <StoreList />
                        </ProtectedRoute>
                    }
                />

                {/* Rating History */}
                <Route
                    path="/rating-history"
                    element={
                        <ProtectedRoute allowedRoles={["USER"]}>
                            <RatingHistory />
                        </ProtectedRoute>
                    }
                />

                {/* STORE OWNER Dashboard */}
                <Route
                    path="/owner-dashboard"
                    element={
                        <ProtectedRoute allowedRoles={["STORE_OWNER"]}>
                            <OwnerDashboard />
                        </ProtectedRoute>
                    }
                />

                {/* ADMIN Dashboard */}
                <Route
                    path="/admin-dashboard"
                    element={
                        <ProtectedRoute allowedRoles={["ADMIN"]}>
                            <AdminDashboard />
                        </ProtectedRoute>
                    }
                />

            </Routes>

        </BrowserRouter>
    );
}

export default App;


