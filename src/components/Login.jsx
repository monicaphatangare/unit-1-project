// Checks login credentials and opens Discover Partners.

import { useState } from "react";
import { Link, useLocation } from "react-router-dom";

import {
    getUsers,
    validateLogin,
    loginUser
} from "../utils/userStorage";

import "./Login.css";

// Reusable password visibility icon
// Used in both Login and Register components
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
            {/* Eye shape */}

            <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" />

            {/* Eye pupil */}

            <circle cx="12" cy="12" r="3" />

            {/* Slash when password is visible */}

            {visible && <path d="M3 3l18 18" />}
        </svg>
    );
}

function Login() {
    // Store login form values
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState("");
    const [saving, setSaving] = useState(false);

    // Read registration success message
    const location = useLocation();

    // Validate and login user
    async function handleLogin(event) {
        event.preventDefault();
        setError("");

        // Validate required fields
        if (!email.trim() || !password) {
            setError("Email and password are required.");
            return;
        }

        // Validate email format
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
            setError("Please enter a valid email address.");
            return;
        }

        setSaving(true);

        try {
            // Find registered user by email
            const user = getUsers().find(
                u => u.email.toLowerCase() ===
                    email.trim().toLowerCase()
            );

            if (!user) {
                setError("Account not found. Please register.");
            } else if (!(await validateLogin(user, password))) {
                setError("Incorrect password.");
            } else {
                // Save logged-in user ID
                loginUser(user.id);

                // Reload application with logged-in user
                window.location.replace(import.meta.env.BASE_URL + "discover");
            }
        } catch {
            setError("Unable to login. Please try again.");
        } finally {
            setSaving(false);
        }
    }

    return (
        <div className="login-container">
            <h1>Login</h1>

            {/* Registration success message */}

            {location.state?.message && (
                <p className="auth-success" role="status">
                    {location.state.message}
                </p>
            )}

            <form
                className="login-form"
                onSubmit={handleLogin}
                noValidate
            >
                <label htmlFor="email">Email Address</label>

                <input
                    id="email"
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                />

                <label htmlFor="password">Password</label>

                <div className="password-container">
                    <input
                        id="password"
                        type={showPassword ? "text" : "password"}
                        autoComplete="current-password"
                        value={password}
                        onChange={e => setPassword(e.target.value)}
                    />

                    <button
                        type="button"
                        className="password-toggle"
                        aria-label={
                            showPassword
                                ? "Hide password"
                                : "Show password"
                        }
                        onClick={() => setShowPassword(!showPassword)}
                    >
                        <EyeIcon visible={showPassword} />
                    </button>
                </div>

                {/* Display error message */}

                {error && (
                    <p className="auth-error" role="alert">
                        {error}
                    </p>
                )}

                <button type="submit" disabled={saving}>
                    {saving ? "Logging in..." : "Login"}
                </button>
            </form>

            <p className="login-footer">
                New user? <Link to="/register">Register</Link>
            </p>
        </div>
    );
}

export default Login;