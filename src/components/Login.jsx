import { useState } from "react";
import { Link, useLocation } from "react-router-dom";

import {
    getUsers,
    validateLogin,
    loginUser
} from "../utils/userStorage";

import "./Login.css";

// Reusable password eye icon
export function EyeIcon({ visible }) {

    return (
        <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden="true"
        >
            <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7" />

            <circle cx="12" cy="12" r="3" />

            {visible && (
                <line x1="3" y1="3" x2="21" y2="21" />
            )}
        </svg>
    );
}

function Login() {

    // Store login information
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    // Control password visibility
    const [showPassword, setShowPassword] = useState(false);

    const [error, setError] = useState("");

    const location = useLocation();

    // Login user
    async function handleLogin(e) {

        e.preventDefault();
        setError("");

        // Check mandatory fields
        if (!email.trim() || !password.trim()) {
            setError("Email and password are required.");
            return;
        }

        // Validate email format
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
            setError("Enter a valid email address.");
            return;
        }

        // Get users from LocalStorage
        const users = getUsers();

        // Find existing user
        const user = users.find(
            user => user.email.toLowerCase() ===
                email.trim().toLowerCase()
        );

        // User does not exist
        if (!user) {
            setError("Account not found. Please register.");
            return;
        }

        try {

            // Check password
            const validPassword = await validateLogin(user, password);

            if (!validPassword) {
                setError("Incorrect password.");
                return;
            }

            // Save logged-in user ID
            loginUser(user.id);

            // Open Discover Partners page
            window.location.replace("/");

        } catch {
            setError("Unable to login. Please try again.");
        }
    }

    return (
        <div className="login-container">

            <h1>Login</h1>

            {/* Registration success message */}

            {location.state?.message && (
                <p className="login-success">
                    {location.state.message}
                </p>
            )}

            <form
                className="login-form"
                onSubmit={handleLogin}
                noValidate
            >

                {/* Email */}

                <label htmlFor="loginEmail">Email Address *</label>

                <input
                    id="loginEmail"
                    type="email"
                    value={email}
                    placeholder="Enter email"
                    onChange={e => setEmail(e.target.value)}
                    required
                />

                {/* Password */}

                <label htmlFor="loginPassword">Password *</label>

                <div className="password-container">

                    <input
                        id="loginPassword"
                        type={showPassword ? "text" : "password"}
                        value={password}
                        placeholder="Enter password"
                        onChange={e => setPassword(e.target.value)}
                        autoComplete="current-password"
                        required
                    />

                    {/* Show or hide password */}

                    <button
                        type="button"
                        className="password-toggle"
                        aria-label={showPassword
                            ? "Hide password" : "Show password"}
                        onClick={() => setShowPassword(!showPassword)}
                    >
                        <EyeIcon visible={showPassword} />
                    </button>

                </div>

                {/* Display error message */}

                {error && (
                    <p className="login-error">{error}</p>
                )}

                <button type="submit">Login</button>

            </form>

            {/* Registration link */}

            <p className="login-footer">
                Don't have an account?{" "}
                <Link to="/register">Register</Link>
            </p>

        </div>
    );
}

export default Login;
