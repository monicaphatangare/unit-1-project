import { useState } from "react";
import currentUser from "../currentUser";
import { saveSession } from "../utils/sessionStorage";
import "./ScheduleSession.css";

function ScheduleSession({ request, onUpdate }) {

    const [showForm, setShowForm] = useState(false);
    const [date, setDate] = useState("");
    const [time, setTime] = useState("");
    const [duration, setDuration] = useState("");
    const [description, setDescription] = useState("");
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

        // Prevent past date and time
        if (new Date(date + "T" + time) <= new Date()) {
            setError("Please select a future date and time.");
            return;
        }

        // Create session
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

            const saved = saveSession(session, currentUser.id);

            if (saved) {
                setMessage("Session created successfully!");
                setShowForm(false);

                setDate("");
                setTime("");
                setDuration("");
                setDescription("");
            // Refresh parent component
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

    // Only accepted requests allow scheduling
    if (request.status !== "Accepted" ||
        request.senderId !== currentUser.id) {

        return null;
    }

    return (
        <div>

            {/* Schedule Session Button */}

            {!showForm && (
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

            {/* Schedule Session Form */}

            {showForm && (

                <form
                    className="session-form"
                    onSubmit={handleSchedule}
                >

                    <h3>Schedule Learning Session</h3>

                    {/* Fixed Learning Skill */}

                    <p>
                        <strong>Skill: </strong>
                        {request.skillToLearn}
                    </p>

                    {/* Session Date */}

                    <label htmlFor="session-date">Session Date</label>

                    <input
                        id="session-date"
                        type="date"
                        value={date}
                        onChange={(event) =>
                            setDate(event.target.value)
                        }
                        required
                    />

                    {/* Start Time */}

                    <label htmlFor="session-time">Start Time</label>

                    <input
                        id="session-time"
                        type="time"
                        value={time}
                        onChange={(event) =>
                            setTime(event.target.value)
                        }
                        required
                    />

                    {/* Duration */}

                    <label htmlFor="session-duration">Duration</label>

                    <select
                        id="session-duration"
                        value={duration}
                        onChange={(event) =>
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

                    {/* Optional Description */}

                    <label htmlFor="session-description">
                        Description (Optional)
                    </label>

                    <textarea
                        id="session-description"
                        rows="4"
                        placeholder="Enter meeting link, message, phone number or additional instructions..."
                        value={description}
                        onChange={(event) =>
                            setDescription(event.target.value)
                        }
                    />

                    {/* Error Message */}

                    {error && (
                        <p className="session-error">
                            {error}
                        </p>
                    )}

                    {/* Confirm Button */}

                    <button
                        type="submit"
                        className="schedule-button"
                    >
                        Confirm Session
                    </button>

                    {/* Cancel Button */}

                    <button
                        type="button"
                        className="cancel-button"
                        onClick={() => setShowForm(false)}
                    >
                        Cancel
                    </button>

                </form>

            )}

            {/* Success Message */}

            {message && (
                <p className="session-success" role="status">
                    {message}
                </p>
            )}

        </div>
    );
}

export default ScheduleSession;