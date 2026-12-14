// Shows upcoming learning and teaching sessions and session history.

import { useState, useEffect } from "react";
import currentUser from "../currentUser";
import { getUsers } from "../utils/userStorage";

import {
    getRequests,
    getSessionEndTime
} from "../utils/exchangeRequest";

import {
    getSessions,
    cancelSession,
    rescheduleSession,
    isActiveExchange
} from "../utils/sessionStorage";

import ConfirmModal from "./ConfirmModal";
import ProviderProfile from "./ProviderProfile";

import "./ScheduledSessions.css";

function ScheduledSessions() {
    // Store saved learning sessions
    const [sessions, setSessions] = useState(getSessions);

    // Store selected provider and session
    const [selectedProvider, setSelectedProvider] = useState(null);
    const [selectedSession, setSelectedSession] = useState(null);

    // Store rescheduling form values
    const [date, setDate] = useState("");
    const [time, setTime] = useState("");
    const [duration, setDuration] = useState("");

    // Store messages
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    // Control confirmation modals
    const [cancelId, setCancelId] = useState(null);
    const [confirmReschedule, setConfirmReschedule] = useState(false);

    // Refresh sessions every 30 seconds.
    // Ended sessions automatically move to history.
    useEffect(() => {
        const timer = setInterval(() => {
            setSessions(getSessions());
        }, 30000);

        // Stop timer when component is removed
        return () => clearInterval(timer);
    }, []);

    // Get registered users and exchange requests
    const providers = getUsers();
    const requests = getRequests();

    // Check whether a session has ended
    function hasEnded(session) {
        return getSessionEndTime(session) <= Date.now();
    }

    // Get session start time for sorting
    function start(session) {
        return new Date(
            session.date + "T" + session.time
        ).getTime();
    }

    // Get sessions associated with logged-in user
    const mySessions = sessions.filter(
        session =>
            session.learnerId === currentUser.id ||
            session.teacherId === currentUser.id
    );

    // Get unfinished scheduled sessions
    // Sort earliest sessions first
    const upcoming = mySessions.filter(
        session =>
            session.status === "Scheduled" &&
            !hasEnded(session)
    ).sort((a, b) => start(a) - start(b));

    // Get upcoming learning sessions
    const learning = upcoming.filter(
        session => session.learnerId === currentUser.id
    );

    // Get upcoming teaching sessions
    const teaching = upcoming.filter(
        session => session.teacherId === currentUser.id
    );

    // Get cancelled and ended sessions
    // Sort latest sessions first
    const history = mySessions.filter(
        session =>
            session.status === "Cancelled" ||
            session.status === "Completed" ||
            hasEnded(session)
    ).sort((a, b) => start(b) - start(a));

    // Open confirmation modal before cancelling session
    function handleCancel(session) {
        setCancelId(session.id);
    }

    // Cancel individual session after confirmation
    function confirmCancel() {
        try {
            const saved = cancelSession(
                cancelId,
                currentUser.id
            );

            // Refresh session list
            setSessions(getSessions());

            if (saved) {
                setMessage("Session cancelled successfully.");
            } else {
                setMessage("Unable to cancel session.");
            }
        } catch {
            setMessage(
                "Unable to cancel session. Please try again."
            );
        }

        // Close confirmation modal
        setCancelId(null);
    }

    // Open reschedule form
    function openReschedule(session) {
        setSelectedSession(session);

        // Populate existing session information
        setDate(session.date);
        setTime(session.time);
        setDuration(String(session.duration));

        setError("");
        setMessage("");
    }

    // Validate new session information
    function handleReschedule(event) {
        event.preventDefault();
        setError("");

        const newDate = new Date(date + "T" + time);

        // Validate required fields, duration and future date
        if (!date ||
            !time ||
            ![30, 60, 90, 120].includes(Number(duration)) ||
            !(newDate.getTime() > Date.now())) {

            setError(
                "Select a valid future date, time and duration."
            );

            return;
        }

        // Open reschedule confirmation modal
        setConfirmReschedule(true);
    }

    // Save updated session after confirmation
    function saveReschedule() {
        setConfirmReschedule(false);

        try {
            const saved = rescheduleSession(
                selectedSession.id,
                currentUser.id,
                date,
                time,
                duration
            );

            if (saved) {
                // Refresh session list
                setSessions(getSessions());

                // Close reschedule form
                setSelectedSession(null);

                setMessage(
                    "Session rescheduled successfully."
                );
            } else {
                setError("Unable to reschedule this session.");
            }
        } catch {
            setError(
                "Unable to save session. Please try again."
            );
        }
    }

    // Display an individual session card
    function displaySession(session) {
        // Determine current user's role
        const isLearner =
            session.learnerId === currentUser.id;

        // Identify the other participant
        const partner = providers.find(
            user => user.id === (
                isLearner
                    ? session.teacherId
                    : session.learnerId
            )
        );

        // Find related exchange request
        const request = requests.find(
            r => r.id === session.exchangeRequestId
        );

        // Calculate Ended status based on session end time
        const status =
            session.status === "Scheduled" && hasEnded(session)
                ? "Ended"
                : session.status;

        return (
            <div className="session-card" key={session.id}>

                {/* Partner avatar */}

                <div className="provider-avatar">
                    {(partner?.name || "?").charAt(0)}
                </div>

                {/* Partner name */}

                <h3>
                    {partner?.name || "Unknown member"}
                </h3>

                {/* Current user role */}

                <p>
                    <strong>Role: </strong>
                    {isLearner ? "Learner" : "Teacher"}
                </p>

                {/* Session skill */}

                <p>
                    <strong>Skill: </strong>
                    {session.skill}
                </p>

                {/* Session date */}

                <p>
                    <strong>Date: </strong>
                    {session.date}
                </p>

                {/* Session start time */}

                <p>
                    <strong>Time: </strong>
                    {session.time}
                </p>

                {/* Session duration */}

                <p>
                    <strong>Duration: </strong>
                    {session.duration} minutes
                </p>

                {/* Session status */}

                <p>
                    <strong>Status: </strong>

                    <span className={status.toLowerCase()}>
                        {status}
                    </span>
                </p>

                {/* Related exchange status */}

                <p>
                    <strong>Exchange Status: </strong>
                    {request?.status || "Unknown"}
                </p>

                {/* Optional session description */}

                {session.description && (
                    <p>
                        <strong>Description: </strong>
                        {session.description}
                    </p>
                )}

                {/* View partner profile */}

                {partner && (
                    <button
                        type="button"
                        className="profile-button"
                        onClick={() => setSelectedProvider(partner)}
                    >
                        View Profile
                    </button>
                )}

                {/* Manage only unfinished scheduled sessions */}

                {status === "Scheduled" &&
                    isActiveExchange(session.exchangeRequestId) && (

                        <div className="session-actions">

                            {/* Reschedule session */}

                            <button
                                type="button"
                                className="reschedule-button"
                                onClick={() => openReschedule(session)}
                            >
                                Reschedule
                            </button>

                            {/* Cancel individual session */}

                            <button
                                type="button"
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

    // Reuse the same layout for learning, teaching and history
    function section(title, items) {
        return (
            <>
                <h2>{title} ({items.length})</h2>

                {items.length === 0 && (
                    <p>No sessions.</p>
                )}

                <div className="session-grid">
                    {items.map(displaySession)}
                </div>
            </>
        );
    }

    return (
        <div className="sessions-container">
            <h1>Scheduled Sessions</h1>

            {/* Display confirmation message */}

            {message && (
                <p role="status">{message}</p>
            )}

            {/* Upcoming learning sessions */}

            {section(
                "Upcoming Learning Sessions",
                learning
            )}

            {/* Upcoming teaching sessions */}

            {section(
                "Upcoming Teaching Sessions",
                teaching
            )}

            {/* Session history */}

            {section("Session History", history)}

            {/* Display selected partner profile */}

            {selectedProvider && (
                <ProviderProfile
                    provider={selectedProvider}
                    onClose={() => setSelectedProvider(null)}
                />
            )}

            {/* Reschedule session form */}

            {selectedSession && (
                <div className="modal-overlay">
                    <div
                        className="profile-modal"
                        role="dialog"
                        aria-modal="true"
                        aria-label="Reschedule Session"
                    >
                        <h2>Reschedule Session</h2>

                        <form
                            className="session-form"
                            onSubmit={handleReschedule}
                        >
                            {/* New session date */}

                            <label htmlFor="reschedule-date">
                                Date
                            </label>

                            <input
                                id="reschedule-date"
                                type="date"
                                value={date}
                                onChange={e => setDate(e.target.value)}
                                required
                            />

                            {/* New session time */}

                            <label htmlFor="reschedule-time">
                                Time
                            </label>

                            <input
                                id="reschedule-time"
                                type="time"
                                value={time}
                                onChange={e => setTime(e.target.value)}
                                required
                            />

                            {/* New session duration */}

                            <label htmlFor="reschedule-duration">
                                Duration
                            </label>

                            <select
                                id="reschedule-duration"
                                value={duration}
                                onChange={e => setDuration(e.target.value)}
                            >
                                {[30, 60, 90, 120].map(d => (
                                    <option key={d} value={d}>
                                        {d} minutes
                                    </option>
                                ))}
                            </select>

                            {/* Display validation error */}

                            {error && (
                                <p
                                    className="session-error"
                                    role="alert"
                                >
                                    {error}
                                </p>
                            )}

                            {/* Save rescheduled session */}

                            <button
                                type="submit"
                                className="reschedule-button"
                            >
                                Save Changes
                            </button>

                            {/* Close form without saving */}

                            <button
                                type="button"
                                className="keep-session-button"
                                onClick={() => setSelectedSession(null)}
                            >
                                Cancel
                            </button>
                        </form>
                    </div>
                </div>
            )}

            {/* Confirmation modal for session cancellation */}

            {cancelId !== null && (
                <ConfirmModal
                    title="Cancel Session"
                    message="Cancel this learning session?"
                    onConfirm={confirmCancel}
                    onClose={() => setCancelId(null)}
                />
            )}

            {/* Confirmation modal for rescheduling */}

            {confirmReschedule && (
                <ConfirmModal
                    title="Reschedule Session"
                    message="Save the new date, time and duration?"
                    onConfirm={saveReschedule}
                    onClose={() => setConfirmReschedule(false)}
                />
            )}
        </div>
    );
}

export default ScheduledSessions;