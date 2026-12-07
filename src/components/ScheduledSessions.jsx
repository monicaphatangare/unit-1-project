import providers from "../providers";
import currentUser from "../currentUser";
import { getSessions } from "../utils/sessionStorage";
import "./IncomingRequest.css";
import "./ScheduleSession.css";

function ScheduledSessions() {

    // Get all sessions
    const sessions = getSessions();

    // Display sessions where current user is teacher or learner
    const mySessions = sessions.filter(
        (session) =>
            session.teacherId === currentUser.id ||
            session.learnerId === currentUser.id
    );

    // Find user name
    function getUserName(userId) {

        const user = providers.find(
            (provider) => provider.id === userId
        );

        if (user) {
            return user.name;
        }

        return "Unknown member";
    }

    return (
        <div className="incoming-container">

            <h1>Scheduled Sessions</h1>

            <p>View your upcoming learning and teaching sessions.</p>

            <p>{mySessions.length} sessions scheduled</p>

            {/* Empty State */}

            {mySessions.length === 0 && (
                <p>You have no scheduled sessions.</p>
            )}

            {/* Session Cards */}

            <div className="request-grid">

                {mySessions.map((session) => (

                    <div className="request-card" key={session.id}>

                        <h2>{session.skill}</h2>

                        <p>
                            <strong>Teacher: </strong>
                            {getUserName(session.teacherId)}
                        </p>

                        <p>
                            <strong>Learner: </strong>
                            {getUserName(session.learnerId)}
                        </p>

                        <p>
                            <strong>Your Role: </strong>

                            {session.teacherId === currentUser.id
                                ? "Teacher"
                                : "Learner"}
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

                    </div>

                ))}

            </div>

        </div>
    );
}

export default ScheduledSessions;