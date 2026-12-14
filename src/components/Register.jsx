// Creates a new user account in LocalStorage.

import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
    getRegisteredUsers,
    hashPassword,
    saveUser
} from "../utils/userStorage";

import validatePassword from "../utils/passwordValidation";
import { EyeIcon } from "./Login";

import "./Register.css";

function Register() {
    // Store registration form values
    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    // Control password visibility
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    // Store error message and registration status
    const [error, setError] = useState("");
    const [saving, setSaving] = useState(false);

    // Navigate to another page
    const navigate = useNavigate();

    // Validate and register new user
    async function handleRegister(event) {
        event.preventDefault();
        setError("");

        // Validate required fields
        if (!firstName.trim() ||
            !lastName.trim() ||
            !email.trim() ||
            !password ||
            !confirmPassword) {

            setError("All fields are required.");
            return;
        }

        // Validate name length
        if (firstName.trim().length > 50 ||
            lastName.trim().length > 50) {

            setError("Names must not exceed 50 characters.");
            return;
        }

        // Validate email format
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
            setError("Please enter a valid email address.");
            return;
        }

        // Check whether email is already registered
        const existingUser = getRegisteredUsers().some(
            user => user.email.toLowerCase() ===
                email.trim().toLowerCase()
        );

        if (existingUser) {
            setError("Email already registered.");
            return;
        }

        // Validate password requirements
        const validationError = validatePassword(password);

        if (validationError) {
            setError(validationError);
            return;
        }

        // Check whether passwords match
        if (password !== confirmPassword) {
            setError("Passwords do not match.");
            return;
        }

        setSaving(true);

        try {
            // Create user with empty profile information
            const user = {
                id: Date.now(),
                firstName: firstName.trim(),
                lastName: lastName.trim(),
                name: firstName.trim() + " " + lastName.trim(),
                email: email.trim().toLowerCase(),
                passwordHash: await hashPassword(password),
                designation: "",
                location: "",
                bio: "",
                linkedIn: "",
                teach: "",
                learn: "",
                timeZone: Intl.DateTimeFormat()
                    .resolvedOptions().timeZone,
                availability: []
            };

            // Save user and redirect to Login
            if (saveUser(user)) {
                navigate("/login", {
                    replace: true,
                    state: {
                        message: "Registration successful! Please login."
                    }
                });
            } else {
                setError("Email already registered.");
            }
        } catch {
            setError("Unable to register. Please try again.");
        } finally {
            setSaving(false);
        }
    }

    return (
        <div className="register-container">
            <h1>Register</h1>

            <form
                className="register-form"
                onSubmit={handleRegister}
                noValidate
            >
                {/* First name */}

                <label htmlFor="firstName">First Name</label>

                <input
                    id="firstName"
                    autoComplete="given-name"
                    value={firstName}
                    onChange={e => setFirstName(e.target.value)}
                />

                {/* Last name */}

                <label htmlFor="lastName">Last Name</label>

                <input
                    id="lastName"
                    autoComplete="family-name"
                    value={lastName}
                    onChange={e => setLastName(e.target.value)}
                />

                {/* Email address */}

                <label htmlFor="email">Email Address</label>

                <input
                    id="email"
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                />

                {/* Password */}

                <label htmlFor="password">Password</label>

                <div className="password-container">
                    <input
                        id="password"
                        type={showPassword ? "text" : "password"}
                        autoComplete="new-password"
                        value={password}
                        onChange={e => setPassword(e.target.value)}
                    />

                    {/* Show or hide password */}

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

                <small>
                    At least 8 characters, one uppercase letter
                    and one special character.
                </small>

                {/* Confirm password */}

                <label htmlFor="confirmPassword">
                    Confirm Password
                </label>

                <div className="password-container">
                    <input
                        id="confirmPassword"
                        type={
                            showConfirmPassword
                                ? "text"
                                : "password"
                        }
                        autoComplete="new-password"
                        value={confirmPassword}
                        onChange={e =>
                            setConfirmPassword(e.target.value)
                        }
                    />

                    <button
                        type="button"
                        className="password-toggle"
                        aria-label={
                            showConfirmPassword
                                ? "Hide confirmation password"
                                : "Show confirmation password"
                        }
                        onClick={() =>
                            setShowConfirmPassword(!showConfirmPassword)
                        }
                    >
                        <EyeIcon visible={showConfirmPassword} />
                    </button>
                </div>

                {/* Display error message */}

                {error && (
                    <p className="auth-error" role="alert">
                        {error}
                    </p>
                )}

                <button type="submit" disabled={saving}>
                    {saving ? "Registering..." : "Register"}
                </button>
            </form>

            <p className="login-footer">
                Already registered? <Link to="/login">Login</Link>
            </p>
        </div>
    );
}

export default Register;