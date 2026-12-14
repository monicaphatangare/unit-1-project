import { Link } from "react-router-dom";
import "./Home.css";

function Home({ user }) {
    return (
        <div className="home-container">

            {/* Welcome section */}

            <section className="home-intro">
                <div className="home-content">
                    <p className="home-tagline">
                        CONNECT • LEARN • SHARE
                    </p>

                    <h1>Your skills can make a difference.</h1>

                    <p>
                        Discover new skills, share what you know and build
                        meaningful connections with learning partners.
                    </p>

                    {/* Display links based on login status */}

                    <div className="home-actions">
                        {user ? (
                            <Link className="home-button" to="/discover">
                                Discover Partners
                            </Link>
                        ) : (
                            <Link className="home-button" to="/register">
                                Get Started
                            </Link>
                        )}

                        <Link
                            className="home-button secondary"
                            to="/about"
                        >
                            Learn More
                        </Link>
                    </div>
                </div>

                {/* Decorative icons without external libraries */}

                <div className="home-illustration" aria-hidden="true">
                    <span className="illustration-skill">💻</span>
                    <span className="illustration-skill">📚</span>

                    <div className="handshake-circle">🤝</div>

                    <span className="illustration-skill">🎨</span>
                    <span className="illustration-skill">💡</span>
                </div>
            </section>

            {/* Explain the four steps in learning journey */}

            <section className="home-features">
                <h2>How SkillBridge Works</h2>

                <p className="section-description">
                    Your learning journey in four simple steps.
                </p>

                <ol className="home-steps">
                    <li>
                        <span className="feature-icon" aria-hidden="true">
                            👤
                        </span>

                        <p className="step-number">STEP 1</p>

                        <h3>Create Your Profile</h3>

                        <p>
                            Add skills you can teach and skills
                            you want to learn.
                        </p>
                    </li>

                    <li>
                        <span className="feature-icon" aria-hidden="true">
                            🔍
                        </span>

                        <p className="step-number">STEP 2</p>

                        <h3>Discover Partners</h3>

                        <p>
                            Find people who match your learning interests.
                        </p>
                    </li>

                    <li>
                        <span className="feature-icon" aria-hidden="true">
                            🤝
                        </span>

                        <p className="step-number">STEP 3</p>

                        <h3>Exchange Skills</h3>

                        <p>
                            Connect with partners through skill exchange
                            requests.
                        </p>
                    </li>

                    <li>
                        <span className="feature-icon" aria-hidden="true">
                            📅
                        </span>

                        <p className="step-number">STEP 4</p>

                        <h3>Schedule Sessions</h3>

                        <p>
                            Choose a time to learn, teach and grow together.
                        </p>
                    </li>
                </ol>
            </section>

            {/* Benefits of using SkillBridge */}

            <section className="home-benefits">
                <h2>Why Choose SkillBridge?</h2>

                <ul className="benefits-list">
                    <li>
                        <span aria-hidden="true">✓</span>
                        Learn at your own pace
                    </li>

                    <li>
                        <span aria-hidden="true">✓</span>
                        Share your knowledge with others
                    </li>

                    <li>
                        <span aria-hidden="true">✓</span>
                        Connect with learning partners
                    </li>

                    <li>
                        <span aria-hidden="true">✓</span>
                        Flexible learning schedules
                    </li>
                </ul>
            </section>

            {/* Encourage users to begin learning */}

            <section className="home-bottom">
                <h2>Ready to start learning?</h2>

                <p>
                    Take the first step towards learning something new.
                </p>

                {user ? (
                    <Link className="home-button" to="/discover">
                        Find Learning Partners
                    </Link>
                ) : (
                    <Link className="home-button" to="/register">
                        Join SkillBridge
                    </Link>
                )}
            </section>

        </div>
    );
}

export default Home;