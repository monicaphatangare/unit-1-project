import { useState } from "react";
import { Link } from "react-router-dom";
import providers from "../providers";

import {
    getRegisteredUsers,
    hashPassword,
    saveUser
} from "../utils/userStorage";

import "./Register.css";

function Register() {

    // Store registration information
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    // NEW - Password visibility
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    // Store messages
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const [saving, setSaving] = useState(false);

    // Validate registration information
    function validateRegistration() {

        // Validate mandatory fields
        if (
            name.trim() === "" ||
            email.trim() === "" ||
            password.trim() === "" ||
            confirmPassword.trim() === ""
        ) {
            return "All fields are required.";
        }

        // Validate name
        if (name.trim().length < 2 ||
            name.trim().length > 50) {

            return "Name must contain between 2 and 50 characters.";
        }

        // Validate email format
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email.trim())) {

            return "Please enter a valid email address.";
        }

        // Check duplicate email
        const registeredUsers = getRegisteredUsers();

        const allUsers = [
            ...providers,
            ...registeredUsers
        ];

        const emailExists = allUsers.some(
            (user) =>
                user.email.toLowerCase() ===
                email.trim().toLowerCase()
        );

        if (emailExists) {

            return "An account with this email already exists.";
        }

        // Validate password
        if (password.length < 8) {

            return "Password must contain at least 8 characters.";
        }

        // Validate confirm password
        if (password !== confirmPassword) {

            return "Passwords do not match.";
        }

        return "";
    }

    // Register new user
    async function handleRegister(event) {

        event.preventDefault();

        setError("");
        setSuccess("");

        const validationError = validateRegistration();

        if (validationError !== "") {

            setError(validationError);
            return;
        }

        setSaving(true);

        try {

            // Hash password
            const passwordHash = await hashPassword(password);

            // Create new user
            const newUser = {
                id: Date.now(),
                name: name.trim(),
                email: email.trim().toLowerCase(),
                passwordHash: passwordHash,
                designation: "",
                location: "",
                linkedIn: "",
                teach: "",
                learn: "",
                timeZone: Intl.DateTimeFormat()
                    .resolvedOptions().timeZone,
                availability: []
            };

            // Save user in LocalStorage
            saveUser(newUser);

            // Add user to provider collection
            const { passwordHash: storedHash, ...profile } = newUser;

            providers.push(profile);

            setSuccess("Registration successful!");

            // Clear form
            setName("");
            setEmail("");
            setPassword("");
            setConfirmPassword("");

            // NEW - Reset password visibility
            setShowPassword(false);
            setShowConfirmPassword(false);

        } catch {

            setError("Unable to register. Please try again.");

        } finally {

            setSaving(false);
        }
    }

    // NEW - Display eye icon
    function displayEyeIcon(visible) {

        return (
            <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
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

    return (
        <div className="register-container">

            <h1>Create Account</h1>

            <p>Join SkillBridge and start exchanging skills.</p>

            {!success && (

                <form
                    className="register-form"
                    onSubmit={handleRegister}
                    noValidate
                >

                    {/* Full Name */}

                    <label htmlFor="name">
                        Full Name *
                    </label>

                    <input
                        id="name"
                        type="text"
                        placeholder="Enter your full name"
                        value={name}
                        onChange={(event) =>
                            setName(event.target.value)
                        }
                        required
                    />

                    {/* Email */}

                    <label htmlFor="email">
                        Email Address *
                    </label>

                    <input
                        id="email"
                        type="email"
                        placeholder="Enter your email"
                        value={email}
                        onChange={(event) =>
                            setEmail(event.target.value)
                        }
                        autoComplete="email"
                        required
                    />

                    {/* NEW - Password with eye icon */}

                    <label htmlFor="password">
                        Password *
                    </label>

                    <div className="password-container">

                        <input
                            id="password"
                            type={showPassword ? "text" : "password"}
                            placeholder="Minimum 8 characters"
                            value={password}
                            onChange={(event) =>
                                setPassword(event.target.value)
                            }
                            autoComplete="new-password"
                            required
                        />

                        <button
                            type="button"
                            className="password-toggle"
                            onClick={() =>
                                setShowPassword(!showPassword)
                            }
                            aria-label={
                                showPassword
                                    ? "Hide password"
                                    : "Show password"
                            }
                        >
                            {displayEyeIcon(showPassword)}
                        </button>

                    </div>

                    {/* NEW - Confirm Password with eye icon */}

                    <label htmlFor="confirmPassword">
                        Confirm Password *
                    </label>

                    <div className="password-container">

                        <input
                            id="confirmPassword"
                            type={
                                showConfirmPassword
                                    ? "text"
                                    : "password"
                            }
                            placeholder="Confirm your password"
                            value={confirmPassword}
                            onChange={(event) =>
                                setConfirmPassword(event.target.value)
                            }
                            autoComplete="new-password"
                            required
                        />

                        <button
                            type="button"
                            className="password-toggle"
                            onClick={() =>
                                setShowConfirmPassword(
                                    !showConfirmPassword
                                )
                            }
                            aria-label={
                                showConfirmPassword
                                    ? "Hide confirmation password"
                                    : "Show confirmation password"
                            }
                        >
                            {displayEyeIcon(showConfirmPassword)}
                        </button>

                    </div>

                    {/* Error Message */}

                    {error && (

                        <p className="register-error" role="alert">
                            {error}
                        </p>

                    )}

                    {/* Register Button */}

                    <button
                        type="submit"
                        disabled={saving}
                    >
                        {saving ? "Registering..." : "Register"}
                    </button>

                </form>

            )}

            {/* Registration Success */}

            {success && (

                <div>

                    <p className="register-success" role="status">
                        {success}
                    </p>

                    <p>Your account has been created successfully.</p>

                    <Link to="/">
                        Go to Home
                    </Link>

                </div>

            )}

        </div>
    );
}

export default Register;