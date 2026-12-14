// Creates a learning session for an accepted exchange.

import { useState } from "react";
import currentUser from "../currentUser";
import { saveSession } from "../utils/sessionStorage";

import "./ScheduleSession.css";

function ScheduleSession({ request, onUpdate }) {
    // Control schedule form visibility
    const [showForm, setShowForm] = useState(false);

    // Store session information
    const [date, setDate] = useState("");
    const [time, setTime] = useState("");
    const [duration, setDuration] = useState("");
    const [description, setDescription] = useState("");

    // Store messages
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    // Schedule learning session
    function handleSchedule(event) {
        event.preventDefault();

        setError("");
        setMessage("");

        // Only accepted requests can be scheduled
        if (request.status !== "Accepted") {
            setError("Only accepted requests can be scheduled.");
            return;
        }

        // Validate required fields
        if (date === "" || time === "" || duration === "") {
            setError("Please select date, time and duration.");
            return;
        }

        // Prevent scheduling sessions in the past
        const startTime = new Date(date + "T" + time);

        if (!(startTime.getTime() > Date.now())) {
            setError("Please select a future date and time.");
            return;
        }

        // Create new learning session
        const session = {
            id: Date.now(),
            exchangeRequestId: request.id,
            teacherId: request.receiverId,
            learnerId: request.senderId,
            skill: request.skillToLearn,
            date: date,
            time: time,
            duration: Number(duration),
            description: description,
            status: "Scheduled"
        };

        // Save session in LocalStorage
        try {
            const saved = saveSession(
                session,
                currentUser.id
            );

            if (saved) {
                setMessage("Session created successfully!");

                // Close form and clear input fields
                setShowForm(false);
                setDate("");
                setTime("");
                setDuration("");
                setDescription("");

                // Notify parent component
                if (onUpdate) {
                    onUpdate();
                }
            } else {
                setError("Unable to schedule session.");
            }
        } catch {
            setError("Unable to save session.");
        }
    }

    return (
        <div>

            {/* Schedule session button */}

            {request.status === "Accepted" && !showForm && (
                <button
                    className="schedule-button"
                    onClick={() => {
                        setShowForm(true);
                        setMessage("");
                        setError("");
                    }}
                >
                    Schedule Session
                </button>
            )}

            {/* Schedule session form */}

            {showForm && (
                <form
                    className="session-form"
                    onSubmit={handleSchedule}
                >
                    <h4>Schedule Learning Session</h4>

                    {/* Fixed learning skill */}

                    <p>
                        <strong>Skill: </strong>
                        {request.skillToLearn}
                    </p>

                    {/* Session date */}

                    <label htmlFor={"session-date-" + request.id}>
                        Session Date
                    </label>

                    <input
                        id={"session-date-" + request.id}
                        type="date"
                        value={date}
                        onChange={event =>
                            setDate(event.target.value)
                        }
                        required
                    />

                    {/* Session start time */}

                    <label htmlFor={"session-time-" + request.id}>
                        Start Time
                    </label>

                    <input
                        id={"session-time-" + request.id}
                        type="time"
                        value={time}
                        onChange={event =>
                            setTime(event.target.value)
                        }
                        required
                    />

                    {/* Session duration */}

                    <label htmlFor={"session-duration-" + request.id}>
                        Duration
                    </label>

                    <select
                        id={"session-duration-" + request.id}
                        value={duration}
                        onChange={event =>
                            setDuration(event.target.value)
                        }
                        required
                    >
                        <option value="">Select Duration</option>

                        <option value="30">30 Minutes</option>

                        <option value="60">1 Hour</option>

                        <option value="90">1.5 Hours</option>

                        <option value="120">2 Hours</option>
                    </select>

                    {/* Optional description */}

                    <label htmlFor={"session-description-" + request.id}>
                        Description (Optional)
                    </label>

                    <textarea
                        id={"session-description-" + request.id}
                        rows="4"
                        placeholder="Enter meeting link, message, phone number or additional instructions..."
                        value={description}
                        onChange={event =>
                            setDescription(event.target.value)
                        }
                    />

                    {/* Error message */}

                    {error && (
                        <p className="session-error">
                            {error}
                        </p>
                    )}

                    {/* Confirm session */}

                    <button
                        type="submit"
                        className="schedule-button"
                    >
                        Confirm Session
                    </button>

                    {/* Close form without scheduling */}

                    <button
                        type="button"
                        className="cancel-button"
                        onClick={() => setShowForm(false)}
                    >
                        Cancel
                    </button>
                </form>
            )}

            {/* Success message */}

            {message && (
                <p className="session-success" role="status">
                    {message}
                </p>
            )}
        </div>
    );
}

export default ScheduleSession;