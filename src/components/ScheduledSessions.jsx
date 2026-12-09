import { useState } from "react";
import providers from "../providers";
import currentUser from "../currentUser";
import { getSessions } from "../utils/sessionStorage";
import ProviderProfile from "./ProviderProfile";
import "./ScheduledSessions.css";

function ScheduledSessions() {

    // Store selected partner profile
    const [selectedProvider, setSelectedProvider] = useState(null);

    // Get sessions from LocalStorage
    const sessions = getSessions();

    // Filter future scheduled sessions
    const upcomingSessions = sessions.filter((session) =>
        session.status === "Scheduled" &&
        new Date(session.date + "T" + session.time) > new Date()
    );

    // Sort sessions by date and time
    upcomingSessions.sort((a, b) =>
        new Date(a.date + "T" + a.time) -
        new Date(b.date + "T" + b.time)
    );

    // Get learning sessions
    const learningSessions = upcomingSessions.filter(
        (session) => session.learnerId === currentUser.id
    );

    // Get teaching sessions
    const teachingSessions = upcomingSessions.filter(
        (session) => session.teacherId === currentUser.id
    );

    // Display session card
    function displaySession(session) {

        // Find learning partner
        let partnerId;

        if (session.learnerId === currentUser.id) {
            partnerId = session.teacherId;
        } else {
            partnerId = session.learnerId;
        }

        const partner = providers.find(
            (provider) => provider.id === partnerId
        );

        return (
            <div className="session-card" key={session.id}>

                {/* Partner Picture */}

                {partner && partner.profilePicture ? (
                    <img
                        className="sender-picture"
                        src={partner.profilePicture}
                        alt={partner.name}
                    />
                ) : (
                    <div className="provider-avatar">
                        {partner ? partner.name.charAt(0) : "?"}
                    </div>
                )}

                {/* Partner Name */}

                <h3>
                    {partner ? partner.name : "Unknown member"}
                </h3>

                <p>
                    <strong>Your Role: </strong>
                    {session.learnerId === currentUser.id
                        ? "Learner"
                        : "Teacher"}
                </p>

                <p>
                    <strong>Skill: </strong>
                    {session.skill}
                </p>

                <p>
                    <strong>Date: </strong>
                    {session.date}
                </p>

                <p>
                    <strong>Start Time: </strong>
                    {session.time}
                </p>

                <p>
                    <strong>Duration: </strong>
                    {session.duration} minutes
                </p>

                <p>
                    <strong>Status: </strong>
                    <span className="scheduled-status">
                        {session.status}
                    </span>
                </p>

                {/* Optional Description */}

                {session.description && (
                    <p>
                        <strong>Description: </strong>
                        {session.description}
                    </p>
                )}

                {/* View Partner Profile */}

                {partner && (
                    <button
                        className="profile-button"
                        onClick={() => setSelectedProvider(partner)}
                    >
                        View Profile
                    </button>
                )}

            </div>
        );
    }

    return (
        <main className="sessions-container">

            <h1>Scheduled Sessions</h1>

            <p>
                View your upcoming learning and teaching sessions.
            </p>

            {/* Learning Sessions */}

            <section>

                <h2>
                    Learning Sessions ({learningSessions.length})
                </h2>

                {learningSessions.length === 0 && (
                    <p>No upcoming learning sessions.</p>
                )}

                <div className="session-grid">
                    {learningSessions.map(displaySession)}
                </div>

            </section>

            {/* Teaching Sessions */}

            <section>

                <h2>
                    Teaching Sessions ({teachingSessions.length})
                </h2>

                {teachingSessions.length === 0 && (
                    <p>No upcoming teaching sessions.</p>
                )}

                <div className="session-grid">
                    {teachingSessions.map(displaySession)}
                </div>

            </section>

            {/* Partner Profile */}

            {selectedProvider !== null && (
                <ProviderProfile
                    provider={selectedProvider}
                    onClose={() => setSelectedProvider(null)}
                />
            )}

        </main>
    );
}

export default ScheduledSessions;