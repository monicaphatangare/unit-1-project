import { useState } from "react";
import providers from "../providers";
import currentUser from "../currentUser";
import {
    getSessions,
    cancelSession,
    rescheduleSession
} from "../utils/sessionStorage";
import ProviderProfile from "./ProviderProfile";
import "./ScheduledSessions.css";

function ScheduledSessions() {

    // Store sessions
    const [sessions, setSessions] = useState(getSessions());

    // Store selected provider
    const [selectedProvider, setSelectedProvider] = useState(null);

    // Store selected session
    const [selectedSession, setSelectedSession] = useState(null);

    // Store selected action
    const [action, setAction] = useState("");

    // Store rescheduling information
    const [date, setDate] = useState("");
    const [time, setTime] = useState("");
    const [duration, setDuration] = useState("");

    // Store messages
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    // Get current user's sessions
    const mySessions = sessions.filter((session) =>
        session.teacherId === currentUser.id ||
        session.learnerId === currentUser.id
    );

    // Get upcoming sessions
    const upcomingSessions = mySessions.filter((session) =>
        session.status === "Scheduled" &&
        new Date(session.date + "T" + session.time) > new Date()
    );

    // Sort upcoming sessions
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

    // Get session history
    const sessionHistory = mySessions.filter((session) =>
        session.status === "Cancelled" ||
        session.status === "Completed" ||
        new Date(session.date + "T" + session.time) <= new Date()
    );

    // Sort session history
    sessionHistory.sort((a, b) =>
        new Date(b.date + "T" + b.time) -
        new Date(a.date + "T" + a.time)
    );

    // Open cancellation confirmation
    function openCancel(session) {

        setSelectedSession(session);
        setAction("cancel");
        setMessage("");
        setError("");
    }

    // Open rescheduling form
    function openReschedule(session) {

        setSelectedSession(session);
        setDate(session.date);
        setTime(session.time);
        setDuration(String(session.duration));

        setAction("reschedule");
        setMessage("");
        setError("");
    }

    // Close action form
    function closeAction() {

        setSelectedSession(null);
        setAction("");
        setError("");
    }

    // Confirm cancellation
    function handleCancel() {

        try {

            const cancelled = cancelSession(
                selectedSession.id,
                currentUser.id
            );

            if (cancelled) {
                setSessions(getSessions());
                setMessage("Session cancelled successfully!");
                closeAction();
            } else {
                setError("Unable to cancel session.");
            }

        } catch {
            setError("Unable to save session.");
        }
    }

    // Validate rescheduling form
    function validateReschedule(event) {

        event.preventDefault();

        setError("");

        if (date === "" || time === "" || duration === "") {
            setError("Please select date, time and duration.");
            return;
        }

        const newDate = new Date(date + "T" + time);

        if (isNaN(newDate.getTime()) || newDate <= new Date()) {
            setError("Please select a future date and time.");
            return;
        }

        setAction("confirmReschedule");
    }

    // Confirm rescheduling
    function handleReschedule() {

        try {

            const updated = rescheduleSession(
                selectedSession.id,
                currentUser.id,
                date,
                time,
                duration
            );

            if (updated) {
                setSessions(getSessions());
                setMessage("Session rescheduled successfully!");
                closeAction();
            } else {
                setError("Unable to reschedule session.");
            }

        } catch {
            setError("Unable to save session.");
        }
    }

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

                    <span className={session.status.toLowerCase()}>
                        {session.status}
                    </span>
                </p>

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

                {/* Cancel and Reschedule Buttons */}

                {session.status === "Scheduled" && (

                    <div className="session-actions">

                        <button
                            className="reschedule-button"
                            onClick={() => openReschedule(session)}
                        >
                            Reschedule
                        </button>

                        <button
                            className="cancel-session-button"
                            onClick={() => openCancel(session)}
                        >
                            Cancel Session
                        </button>

                    </div>

                )}

            </div>
        );
    }

    return (
        <main className="sessions-container">

            <h1>Scheduled Sessions</h1>

            <p>View your learning and teaching sessions.</p>

            {/* Success Message */}

            {message && (
                <p className="session-success" role="status">
                    {message}
                </p>
            )}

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

            {/* Session History */}

            <section>

                <h2>
                    Session History ({sessionHistory.length})
                </h2>

                {sessionHistory.length === 0 && (
                    <p>No session history available.</p>
                )}

                <div className="session-grid">
                    {sessionHistory.map(displaySession)}
                </div>

            </section>

            {/* Cancellation and Rescheduling Modal */}

            {selectedSession !== null && (

                <div className="modal-overlay">

                    <div
                        className="profile-modal"
                        role="dialog"
                        aria-modal="true"
                        aria-label="Manage Session"
                    >

                        {/* Cancel Confirmation */}

                        {action === "cancel" && (

                            <>
                                <h2>Cancel Session</h2>

                                <p>
                                    Are you sure you want to cancel
                                    this session?
                                </p>

                                <button
                                    className="cancel-session-button"
                                    onClick={handleCancel}
                                >
                                    Yes, Cancel
                                </button>

                                <button
                                    className="keep-session-button"
                                    onClick={closeAction}
                                >
                                    No, Keep Session
                                </button>
                            </>

                        )}

                        {/* Rescheduling Form */}

                        {action === "reschedule" && (

                            <form
                                className="session-form"
                                onSubmit={validateReschedule}
                            >

                                <h2>Reschedule Session</h2>

                                <p>
                                    <strong>Skill: </strong>
                                    {selectedSession.skill}
                                </p>

                                <label htmlFor="newDate">
                                    New Date
                                </label>

                                <input
                                    id="newDate"
                                    type="date"
                                    value={date}
                                    onChange={(event) =>
                                        setDate(event.target.value)
                                    }
                                    required
                                />

                                <label htmlFor="newTime">
                                    New Start Time
                                </label>

                                <input
                                    id="newTime"
                                    type="time"
                                    value={time}
                                    onChange={(event) =>
                                        setTime(event.target.value)
                                    }
                                    required
                                />

                                <label htmlFor="newDuration">
                                    Duration
                                </label>

                                <select
                                    id="newDuration"
                                    value={duration}
                                    onChange={(event) =>
                                        setDuration(event.target.value)
                                    }
                                    required
                                >
                                    <option value="">
                                        Select Duration
                                    </option>

                                    <option value="30">30 Minutes</option>
                                    <option value="60">1 Hour</option>
                                    <option value="90">1.5 Hours</option>
                                    <option value="120">2 Hours</option>

                                </select>

                                <button
                                    type="submit"
                                    className="reschedule-button"
                                >
                                    Reschedule Session
                                </button>

                                <button
                                    type="button"
                                    className="keep-session-button"
                                    onClick={closeAction}
                                >
                                    Cancel
                                </button>

                            </form>

                        )}

                        {/* Reschedule Confirmation */}

                        {action === "confirmReschedule" && (

                            <>
                                <h2>Confirm Rescheduling</h2>

                                <p>
                                    Are you sure you want to
                                    reschedule this session?
                                </p>

                                <p>
                                    <strong>New Date: </strong>
                                    {date}
                                </p>

                                <p>
                                    <strong>New Time: </strong>
                                    {time}
                                </p>

                                <p>
                                    <strong>Duration: </strong>
                                    {duration} minutes
                                </p>

                                <button
                                    className="reschedule-button"
                                    onClick={handleReschedule}
                                >
                                    Yes, Reschedule
                                </button>

                                <button
                                    className="keep-session-button"
                                    onClick={() => {
                                        setAction("reschedule");
                                        setError("");
                                    }}
                                >
                                    Go Back
                                </button>

                                <button
                                    className="keep-session-button"
                                    onClick={closeAction}
                                >
                                    Cancel
                                </button>
                            </>

                        )}

                        {/* Error Message */}

                        {error && (
                            <p className="session-error" role="alert">
                                {error}
                            </p>
                        )}

                    </div>

                </div>

            )}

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