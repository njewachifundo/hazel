import React from "react";
import { useNavigate } from "react-router-dom";
import "../styles/login.css";

import foodImg from "../assets/food.png";
import logoImg from "../assets/logo.png";

const Register: React.FC = () => {
    const navigate = useNavigate();

    const handleRegister = (e: React.FormEvent) => {
        e.preventDefault();
        navigate("/"); // go back to login after register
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
                    <h2>Create Account</h2>

                    <form onSubmit={handleRegister}>
                        <label>Full Name</label>
                        <input type="text" placeholder="hazel promise" required />

                        <label>Email</label>
                        <input type="email" placeholder="hazel@gmail.com" required />

                        <label>Password</label>
                        <input type="password" placeholder="Password" required />

                        <label>Confirm Password</label>
                        <input type="password" placeholder="Confirm Password" required />

                        <button className="btn">Register</button>
                    </form>

                    <p className="register">
                        Already have an account?{" "}
                        <span onClick={() => navigate("/")}>Login</span>
                    </p>
                </div>

            </div>
        </div>
    );
};

export default Register;