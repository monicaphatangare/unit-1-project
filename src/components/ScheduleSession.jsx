import { useState } from "react";
import currentUser from "../currentUser";
import { scheduleSession } from "../utils/exchangeRequest";

function ScheduleSession({ request, onUpdate }) {

    const [showForm, setShowForm] = useState(false);
    const [sessionDate, setSessionDate] = useState("");
    const [message, setMessage] = useState("");

    // Save learning session
    function handleSchedule() {

        if (sessionDate === "") {
            setMessage("Please select a date and time.");
            return;
        }

        const saved = scheduleSession(
            request.id,
            currentUser.id,
            sessionDate
        );

        if (saved) {
            setMessage("Session scheduled successfully.");
            setShowForm(false);
            onUpdate();
        } else {
            setMessage("Unable to schedule. Select a future date and time.");
        }
    }

    return (
        <div>

            {request.sessionDate && (
                <p>
                    <strong>Scheduled Session: </strong>
                    {new Date(request.sessionDate).toLocaleString()}
                </p>
            )}

            <button
                className="schedule-button"
                onClick={() => setShowForm(true)}
            >
                Schedule Session
            </button>

            {showForm && (
                <div className="schedule-form">

                    <label>
                        Select Date and Time

                        <input
                            type="datetime-local"
                            value={sessionDate}
                            onChange={(event) =>
                                setSessionDate(event.target.value)
                            }
                        />
                    </label>

                    <button
                        className="accept-button"
                        onClick={handleSchedule}
                    >
                        Save Session
                    </button>

                    <button
                        className="reject-button"
                        onClick={() => setShowForm(false)}
                    >
                        Cancel
                    </button>

                </div>
            )}

            {message && <p role="status">{message}</p>}

        </div>
    );
}

export default ScheduleSession;