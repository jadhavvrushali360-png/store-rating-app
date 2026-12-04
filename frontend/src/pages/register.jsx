
import React, { useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";
import "./register.css";

function Register() {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        address: "",
        role: "USER"
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleRegister = async (e) => {
        e.preventDefault();

        try {
            const response = await API.post(
                "/auth/register",
                formData
            );

            alert(response.data.message);

            setFormData({
                name: "",
                email: "",
                password: "",
                address: "",
                role: "USER"
            });

        } catch (error) {
            alert(
                error.response?.data?.message ||
                "Registration failed"
            );
        }
    };

    return (
        <div className="register-page">

            <div className="register-card">

                <div className="register-icon">
                    ⭐
                </div>

                <h1>Create Account</h1>

                <p className="register-subtitle">
                    Join our Store Rating Platform
                </p>

                <form onSubmit={handleRegister}>

                    <div className="register-input-group">
                        <label>Full Name</label>
                        <input
                            name="name"
                            placeholder="Enter your name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="register-input-group">
                        <label>Email Address</label>
                        <input
                            name="email"
                            type="email"
                            placeholder="Enter your email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="register-input-group">
                        <label>Password</label>
                        <input
                            name="password"
                            type="password"
                            placeholder="Enter your password"
                            value={formData.password}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="register-input-group">
                        <label>Address</label>
                        <textarea
                            name="address"
                            placeholder="Enter your address"
                            value={formData.address}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="register-input-group">
                        <label>Select Role</label>

                        <select
                            name="role"
                            value={formData.role}
                            onChange={handleChange}
                        >
                            <option value="USER">Normal User</option>
                            <option value="STORE_OWNER">Store Owner</option>
                        </select>
                    </div>

                    <button
                        type="submit"
                        className="register-button"
                    >
                        Create Account
                    </button>

                </form>

                <p className="register-footer">
                    Already have an account?
                    {" "}
                    <span onClick={() => navigate("/")}>
                        Login
                    </span>
                </p>

            </div>

        </div>
    );
}

export default Register;


