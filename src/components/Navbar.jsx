import { NavLink } from "react-router-dom";
import "./Navbar.css";

function Navbar() {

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

            <NavLink to="/register">
                Register
            </NavLink>

        </nav>
    );
}

export default Navbar;