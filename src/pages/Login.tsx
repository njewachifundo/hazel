import React from "react";
import { useNavigate } from "react-router-dom";
import "../styles/login.css";

import foodImg from "../assets/food.png";
import logoImg from "../assets/logo.png";

const Login: React.FC = () => {
    const navigate = useNavigate();

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        navigate("/dashboard"); // redirect
    };

    return (
        <div className="container">
            <div className="card">

                {/* LEFT SIDE */}
                <div className="left">
                    <img src={logoImg} className="logo" alt="logo" />
                    <img src={foodImg} className="food-image" alt="food" />
                </div>

                {/* RIGHT SIDE */}
                <div className="right">
                    <h2>Login</h2>

                    <form onSubmit={handleLogin}>
                        <label>Email</label>
                        <input type="email" placeholder="username@gmail.com" required />

                        <label>Password</label>
                        <input type="password" placeholder="Password" required />

                        <div className="forgot">Forgot Password?</div>

                        <button className="btn">Sign in</button>
                    </form>

                    <p className="register">
                        Don’t have an account?{" "}
                        <span onClick={() => navigate("/register")}>Register</span>
                    </p>
                </div>

            </div>
        </div>
    );
};

export default Login;