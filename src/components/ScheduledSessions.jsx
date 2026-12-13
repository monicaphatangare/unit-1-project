import { useState, useEffect } from "react";
import { getUsers } from "../utils/userStorage";
import currentUser from "../currentUser";
import { getRequests, getSessionEndTime } from "../utils/exchangeRequest";
import { getSessions, cancelSession, rescheduleSession, isActiveExchange } from "../utils/sessionStorage";
import ProviderProfile from "./ProviderProfile";
import "./ScheduledSessions.css";

function ScheduledSessions() {

    const providers = getUsers();

    // Store sessions
    const [sessions, setSessions] = useState(getSessions());

    // Store selected provider and session
    const [selectedProvider, setSelectedProvider] = useState(null);
    const [selectedSession, setSelectedSession] = useState(null);

    // Rescheduling information
    const [date, setDate] = useState("");
    const [time, setTime] = useState("");
    const [duration, setDuration] = useState("");

    // Store messages
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    // Refresh sessions every 30 seconds
    useEffect(() => {

        const interval = setInterval(() => {

            setSessions(getSessions());

        }, 30000);

        return () => clearInterval(interval);

    }, []);

    // Check whether a session has ended
    function hasSessionEnded(session) {

        return getSessionEndTime(session) <= Date.now();
    }

    // Get current user's sessions
    const mySessions = sessions.filter(
        (session) =>
            session.teacherId === currentUser.id ||
            session.learnerId === currentUser.id
    );

    // Get upcoming and in-progress sessions
    const upcomingSessions = mySessions.filter(
        (session) =>
            session.status === "Scheduled" &&
            !hasSessionEnded(session)
    );

    // Sort upcoming sessions
    upcomingSessions.sort((a, b) =>
        new Date(a.date + "T" + a.time) -
        new Date(b.date + "T" + b.time)
    );

    // Learning sessions
    const learningSessions = upcomingSessions.filter(
        (session) => session.learnerId === currentUser.id
    );

    // Teaching sessions
    const teachingSessions = upcomingSessions.filter(
        (session) => session.teacherId === currentUser.id
    );

    // Move ended or cancelled sessions to history
    const sessionHistory = mySessions.filter(
        (session) =>
            session.status === "Cancelled" ||
            session.status === "Completed" ||
            hasSessionEnded(session)
    );

    // Sort session history
    sessionHistory.sort((a, b) =>
        new Date(b.date + "T" + b.time) -
        new Date(a.date + "T" + a.time)
    );

    // Cancel session
    function handleCancel(session) {

        setMessage("");

        const confirmed = window.confirm(
            "Are you sure you want to cancel this session?"
        );

        if (!confirmed) {
            return;
        }

        try {

            const cancelled = cancelSession(
                session.id,
                currentUser.id
            );

            setSessions(getSessions());

            if (cancelled) {

                setMessage("Session cancelled successfully!");

            } else {

                setMessage("Unable to cancel session.");
            }

        } catch {

            setMessage("Unable to save session.");
        }
    }

    // Open rescheduling form
    function openReschedule(session) {

        setSelectedSession(session);

        setDate(session.date);
        setTime(session.time);
        setDuration(String(session.duration));

        setError("");
        setMessage("");
    }

    // Close rescheduling form
    function closeReschedule() {

        setSelectedSession(null);
        setError("");
    }

    // Reschedule session
    function handleReschedule(event) {

        event.preventDefault();

        setError("");

        // Validate required fields
        if (date === "" || time === "" || duration === "") {

            setError("Please select date, time and duration.");
            return;
        }

        // Validate new date and time
        const newDate = new Date(date + "T" + time);

        if (isNaN(newDate.getTime()) || newDate <= new Date()) {

            setError("Please select a future date and time.");
            return;
        }

        // Ask for confirmation
        const confirmed = window.confirm(
            "Are you sure you want to reschedule this session?"
        );

        if (!confirmed) {
            return;
        }

        try {

            const updated = rescheduleSession(
                selectedSession.id,
                currentUser.id,
                date,
                time,
                duration
            );

            setSessions(getSessions());

            if (updated) {

                setMessage("Session rescheduled successfully!");
                closeReschedule();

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

        // Find related exchange request
        const request = getRequests().find(
            (request) =>
                request.id === session.exchangeRequestId
        );

        // Display Ended status when session time has passed
        let displayStatus = session.status;

        if (session.status === "Scheduled" &&
            hasSessionEnded(session)) {

            displayStatus = "Ended";
        }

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
                    <strong>Session Status: </strong>

                    <span className={displayStatus.toLowerCase()}>
                        {displayStatus}
                    </span>
                </p>

                {/* Exchange Request Status */}

                {request && (

                    <p>
                        <strong>Exchange Status: </strong>
                        {request.status}
                    </p>

                )}

                {/* Session Description */}

                {session.description && (

                    <p>
                        <strong>Description: </strong>
                        {session.description}
                    </p>

                )}

                {/* View Profile */}

                {partner && (

                    <button
                        className="profile-button"
                        onClick={() => setSelectedProvider(partner)}
                    >
                        View Profile
                    </button>

                )}

                {/* NEW - Cancel and Reschedule only active sessions */}

                {session.status === "Scheduled" &&
                    !hasSessionEnded(session) &&
                    isActiveExchange(session.exchangeRequestId) && (

                    <div className="session-actions">

                        <button
                            className="reschedule-button"
                            onClick={() => openReschedule(session)}
                        >
                            Reschedule
                        </button>

                        <button
                            className="cancel-session-button"
                            onClick={() => handleCancel(session)}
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

            {/* Confirmation Message */}

            {message && <p role="status">{message}</p>}

            {/* Learning Sessions */}

            <h2>
                Learning Sessions ({learningSessions.length})
            </h2>

            {learningSessions.length === 0 && (
                <p>No active learning sessions.</p>
            )}

            <div className="session-grid">
                {learningSessions.map(displaySession)}
            </div>

            {/* Teaching Sessions */}

            <h2>
                Teaching Sessions ({teachingSessions.length})
            </h2>

            {teachingSessions.length === 0 && (
                <p>No active teaching sessions.</p>
            )}

            <div className="session-grid">
                {teachingSessions.map(displaySession)}
            </div>

            {/* Session History */}

            <h2>
                Session History ({sessionHistory.length})
            </h2>

            {sessionHistory.length === 0 && (
                <p>No session history available.</p>
            )}

            <div className="session-grid">
                {sessionHistory.map(displaySession)}
            </div>

            {/* Rescheduling Form */}

            {selectedSession !== null && (

                <div className="modal-overlay">

                    <div
                        className="profile-modal"
                        role="dialog"
                        aria-modal="true"
                        aria-label="Reschedule Session"
                    >

                        <form
                            className="session-form"
                            onSubmit={handleReschedule}
                        >

                            <h2>Reschedule Session</h2>

                            <p>
                                <strong>Skill: </strong>
                                {selectedSession.skill}
                            </p>

                            {/* New Date */}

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

                            {/* New Time */}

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

                            {/* Duration */}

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

                                <option value="30">
                                    30 Minutes
                                </option>

                                <option value="60">
                                    1 Hour
                                </option>

                                <option value="90">
                                    1.5 Hours
                                </option>

                                <option value="120">
                                    2 Hours
                                </option>

                            </select>

                            {/* Error Message */}

                            {error && (
                                <p className="session-error">
                                    {error}
                                </p>
                            )}

                            {/* Confirm Reschedule */}

                            <button
                                type="submit"
                                className="reschedule-button"
                            >
                                Confirm Reschedule
                            </button>

                            {/* Close Form */}

                            <button
                                type="button"
                                className="keep-session-button"
                                onClick={closeReschedule}
                            >
                                Cancel
                            </button>

                        </form>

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