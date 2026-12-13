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

    const navigate = useNavigate();

    // Store registration information
    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    // Control password visibility
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    // Store error and saving status
    const [error, setError] = useState("");
    const [saving, setSaving] = useState(false);

    // Register new user
    async function handleRegister(e) {

        e.preventDefault();
        setError("");

        // Check mandatory fields
        if (!firstName.trim() || !lastName.trim() ||
            !email.trim() || !password.trim() ||
            !confirmPassword.trim()) {

            setError("All fields are required.");
            return;
        }

        // Check name length
        if (firstName.trim().length > 50 ||
            lastName.trim().length > 50) {

            setError("Names must not exceed 50 characters.");
            return;
        }

        // Validate email format
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {

            setError("Enter a valid email address.");
            return;
        }

        // Get existing users from LocalStorage
        const users = getRegisteredUsers();

        // Check if email already exists
        const existingUser = users.find(
            user => user.email.toLowerCase() ===
                email.trim().toLowerCase()
        );

        if (existingUser) {
            setError("Email already registered. Please login.");
            return;
        }

        // Validate password requirements
        const passwordError = validatePassword(password);

        if (passwordError) {
            setError(passwordError);
            return;
        }

        // Check both passwords
        if (password !== confirmPassword) {
            setError("Passwords do not match.");
            return;
        }

        setSaving(true);

        try {

            // Create new user object
            const newUser = {
                id: Date.now(),
                firstName: firstName.trim(),
                lastName: lastName.trim(),

                // Combined name for existing components
                name: firstName.trim() + " " + lastName.trim(),

                email: email.trim().toLowerCase(),
                passwordHash: await hashPassword(password),

                // Profile information will be added later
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

            // Save user in LocalStorage
            if (!saveUser(newUser)) {
                setError("Email already registered.");
                return;
            }

            // Navigate to Login after registration
            navigate("/login", {
                replace: true,
                state: {
                    message: "Registration successful! Please login."
                }
            });

        } catch {
            setError("Unable to register. Please try again.");
        } finally {
            setSaving(false);
        }
    }

    return (
        <div className="register-container">

            <h1>Create Account</h1>

            <form
                className="register-form"
                onSubmit={handleRegister}
                noValidate
            >

                {/* First Name */}

                <label htmlFor="firstName">First Name *</label>

                <input
                    id="firstName"
                    type="text"
                    value={firstName}
                    placeholder="Enter first name"
                    onChange={e => setFirstName(e.target.value)}
                    required
                />

                {/* Last Name */}

                <label htmlFor="lastName">Last Name *</label>

                <input
                    id="lastName"
                    type="text"
                    value={lastName}
                    placeholder="Enter last name"
                    onChange={e => setLastName(e.target.value)}
                    required
                />

                {/* Email */}

                <label htmlFor="email">Email Address *</label>

                <input
                    id="email"
                    type="email"
                    value={email}
                    placeholder="Enter email"
                    onChange={e => setEmail(e.target.value)}
                    required
                />

                {/* Password */}

                <label htmlFor="password">Password *</label>

                <div className="password-container">

                    <input
                        id="password"
                        type={showPassword ? "text" : "password"}
                        value={password}
                        placeholder="Enter password"
                        onChange={e => setPassword(e.target.value)}
                        autoComplete="new-password"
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

                <small>
                    Minimum 8 characters, one uppercase letter
                    and one special character.
                </small>

                {/* Confirm Password */}

                <label htmlFor="confirmPassword">
                    Confirm Password *
                </label>

                <div className="password-container">

                    <input
                        id="confirmPassword"
                        type={showConfirmPassword ? "text" : "password"}
                        value={confirmPassword}
                        placeholder="Confirm password"
                        onChange={e => setConfirmPassword(e.target.value)}
                        autoComplete="new-password"
                        required
                    />

                    <button
                        type="button"
                        className="password-toggle"
                        aria-label={showConfirmPassword
                            ? "Hide confirmation password"
                            : "Show confirmation password"}
                        onClick={() =>
                            setShowConfirmPassword(!showConfirmPassword)
                        }
                    >
                        <EyeIcon visible={showConfirmPassword} />
                    </button>

                </div>

                {/* Display validation error */}

                {error && (
                    <p className="register-error">{error}</p>
                )}

                {/* Register button */}

                <button type="submit" disabled={saving}>
                    {saving ? "Registering..." : "Register"}
                </button>

            </form>

            <p className="login-footer">
                Already have an account?{" "}
                <Link to="/login">Login</Link>
            </p>

        </div>
    );
}

export default Register;
