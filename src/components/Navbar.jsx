// Displays navigation links and controls the mobile hamburger menu.

import { useState } from "react";
import { NavLink } from "react-router-dom";
import { logoutUser } from "../utils/userStorage";

import "./Navbar.css";

function Navbar({ user }) {
    // Control the mobile navigation menu
    const [menuOpen, setMenuOpen] = useState(false);

    // Open or close mobile menu
    function toggleMenu() {
        setMenuOpen(!menuOpen);
    }

    // Close menu after choosing a page
    function closeMenu() {
        setMenuOpen(false);
    }

    // Clear login ID and return to Login page
    function handleLogout() {
        logoutUser();
        window.location.replace(import.meta.env.BASE_URL + "login");
    }

    return (
        <nav className="navbar" aria-label="Main navigation">

            {/* Mobile hamburger menu */}

            <div className="mobile-nav-bar">
                <span>Menu</span>

                <button
                    type="button"
                    className="hamburger-button"
                    aria-label={
                        menuOpen ? "Close navigation" : "Open navigation"
                    }
                    aria-expanded={menuOpen}
                    aria-controls="main-nav-links"
                    onClick={toggleMenu}
                >
                    <span aria-hidden="true">
                        {menuOpen ? "×" : "☰"}
                    </span>
                </button>
            </div>

            {/* Navigation links */}

            <div
                id="main-nav-links"
                className={menuOpen ? "nav-links open" : "nav-links"}
            >
                <NavLink to="/" end onClick={closeMenu}>
                    Home
                </NavLink>

                {user ? (
                    <>
                        {/* Links for logged-in users */}

                        <NavLink to="/discover" onClick={closeMenu}>
                            Discover Partners
                        </NavLink>

                        <NavLink to="/incoming-requests" onClick={closeMenu}>
                            Incoming Requests
                        </NavLink>

                        <NavLink to="/sent-requests" onClick={closeMenu}>
                            Sent Requests
                        </NavLink>

                        <NavLink to="/scheduled-sessions" onClick={closeMenu}>
                            Scheduled Sessions
                        </NavLink>

                        <NavLink to="/my-profile" onClick={closeMenu}>
                            My Profile
                        </NavLink>

                        <NavLink to="/about" onClick={closeMenu}>
                            About
                        </NavLink>

                        <span className="logged-in-user">
                            Welcome, {user.name}
                        </span>

                        <button
                            type="button"
                            className="logout-button"
                            onClick={handleLogout}
                        >
                            Logout
                        </button>
                    </>
                ) : (
                    <>
                        {/* Links for visitors */}

                        <NavLink to="/about" onClick={closeMenu}>
                            About
                        </NavLink>

                        <NavLink to="/login" onClick={closeMenu}>
                            Login
                        </NavLink>

                        <NavLink to="/register" onClick={closeMenu}>
                            Register
                        </NavLink>
                    </>
                )}
            </div>
        </nav>
    );
}

export default Navbar;