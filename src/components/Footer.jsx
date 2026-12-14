import { Link } from "react-router-dom";
import "./Footer.css";

// Common footer displayed on every page

function Footer() {
    return (
        <footer className="site-footer">
            <p>
                © {new Date().getFullYear()} SkillBridge.
                Learn and grow together.
            </p>

            <nav aria-label="Footer navigation">
                <Link to="/">Home</Link>
                <Link to="/about">About</Link>
            </nav>
        </footer>
    );
}

export default Footer;