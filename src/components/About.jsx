import "./About.css";

function About() {
    return (
        <div className="about-container">
            <h1>About SkillBridge</h1>

            {/* Purpose of application */}

            <section>
                <h2>Our Purpose</h2>

                <p>
                    SkillBridge helps learners and teachers connect
                    through peer-to-peer skill exchange.
                    Offering a skill in return is optional.
                </p>
            </section>

            {/* List of application features */}

            <section>
                <h2>What You Can Do</h2>

                <ul>
                    <li>
                        Create a profile and manage your skills.
                    </li>

                    <li>
                        Discover learning partners and exchange requests.
                    </li>

                    <li>
                        Schedule, reschedule or cancel learning sessions.
                    </li>

                    <li>
                        Review session history and complete exchanges.
                    </li>
                </ul>
            </section>

            {/* Information about course project */}

            <section>
                <h2>About This Project</h2>

                <p>
                    This is a React course project.
                    Data is saved in your browser using LocalStorage.
                    It does not connect different browsers or devices
                    to a shared server.
                </p>
            </section>
        </div>
    );
}

export default About;