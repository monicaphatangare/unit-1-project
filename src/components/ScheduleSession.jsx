import { useState } from "react";
import currentUser from "../currentUser";
import { saveSession } from "../utils/sessionStorage";
import "./ScheduleSession.css";

function ScheduleSession({ request }) {

    // Store session information
    const [showForm, setShowForm] = useState(false);
    const [skill, setSkill] = useState(request.skillToLearn);
    const [date, setDate] = useState("");
    const [time, setTime] = useState("");
    const [duration, setDuration] = useState("");
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    // Schedule session
    function handleSchedule(event) {

        event.preventDefault();

        setError("");
        setMessage("");

        // Validate accepted request
        if (request.status !== "Accepted") {
            setError("Only accepted requests can be scheduled.");
            return;
        }

        // Validate required fields
        if (date === "" || time === "" || duration === "") {
            setError("Please select date, time and duration.");
            return;
        }

        // Validate date and time
        const sessionDate = new Date(date + "T" + time);

        if (sessionDate <= new Date()) {
            setError("Please select a future date and time.");
            return;
        }

        // Assign teacher and learner
        let teacherId = request.receiverId;
        let learnerId = request.senderId;

        // If sender is teaching the offered skill
        if (skill === request.skillToTeach &&
            skill !== request.skillToLearn &&
            skill !== "None") {

            teacherId = request.senderId;
            learnerId = request.receiverId;
        }

        // Create session
        const session = {
            id: Date.now(),
            exchangeRequestId: request.id,
            teacherId: teacherId,
            learnerId: learnerId,
            skill: skill,
            date: date,
            time: time,
            duration: Number(duration),
            status: "Scheduled"
        };

        // Save session
        const saved = saveSession(session, currentUser.id);

        if (saved) {

            setMessage("Session scheduled successfully!");

            setShowForm(false);
            setDate("");
            setTime("");
            setDuration("");

        } else {

            setError("Unable to schedule session.");

        }
    }

    return (
        <div className="schedule-container">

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

            {showForm && (

                <form
                    className="session-form"
                    onSubmit={handleSchedule}
                >

                    <h3>Schedule Learning Session</h3>

                    {/* Select Skill */}

                    <label>Skill</label>

                    <select
                        value={skill}
                        onChange={(event) =>
                            setSkill(event.target.value)
                        }
                    >

                        <option value={request.skillToLearn}>
                            {request.skillToLearn}
                        </option>

                        {request.skillToTeach &&
                         request.skillToTeach !== "None" &&
                         request.skillToTeach !== request.skillToLearn && (

                            <option value={request.skillToTeach}>
                                {request.skillToTeach}
                            </option>

                        )}

                    </select>

                    {/* Select Date */}

                    <label>Session Date</label>

                    <input
                        type="date"
                        value={date}
                        onChange={(event) =>
                            setDate(event.target.value)
                        }
                        required
                    />

                    {/* Select Start Time */}

                    <label>Start Time</label>

                    <input
                        type="time"
                        value={time}
                        onChange={(event) =>
                            setTime(event.target.value)
                        }
                        required
                    />

                    {/* Select Duration */}

                    <label>Duration</label>

                    <select
                        value={duration}
                        onChange={(event) =>
                            setDuration(event.target.value)
                        }
                        required
                    >

                        <option value="">Select duration</option>
                        <option value="30">30 Minutes</option>
                        <option value="60">1 Hour</option>
                        <option value="90">1.5 Hours</option>
                        <option value="120">2 Hours</option>

                    </select>

                    {/* Error Message */}

                    {error && (
                        <p className="session-error" role="alert">
                            {error}
                        </p>
                    )}

                    {/* Buttons */}

                    <button
                        type="submit"
                        className="schedule-button"
                    >
                        Confirm Session
                    </button>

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