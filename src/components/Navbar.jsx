import { NavLink } from "react-router-dom";
import currentUser from "../currentUser";
import { logoutUser } from "../utils/userStorage";
import "./Navbar.css";

function Navbar() {

    // Logout user
    function handleLogout() {

        logoutUser();

        window.location.replace("/login");
    }

    return (
        <nav className="navbar">

            <NavLink to="/" end>
                Discover Partners
            </NavLink>

            <NavLink to="/incoming-requests">
                Incoming Requests
            </NavLink>

            <NavLink to="/sent-requests">
                Sent Requests
            </NavLink>

            <NavLink to="/scheduled-sessions">
                Scheduled Sessions
            </NavLink>

            {/* NEW - My Profile */}

            <NavLink to="/my-profile">
                My Profile
            </NavLink>

            {/* Display logged-in user */}

            <span className="logged-in-user">
                Welcome, {currentUser.name}
            </span>

            {/* Logout Button */}

            <button
                type="button"
                className="logout-button"
                onClick={handleLogout}
            >
                Logout
            </button>

        </nav>
    );
}

export default Navbar;