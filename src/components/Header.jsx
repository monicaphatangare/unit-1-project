// Displays the SkillBridge name and handshake logo.

import "./Header.css";

function Header() {
    return (
        <header className="skillbridge-header">
            <div className="brand-title">
                <span
                    className="skillbridge-icon"
                    aria-hidden="true"
                >
                    🤝
                </span>

                <span>
                    Skill<span className="brand-accent">Bridge</span>
                </span>
            </div>
        </header>
    );
}

export default Header;