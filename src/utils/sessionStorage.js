import { getRequests } from "./exchangeRequest";

// Get all scheduled sessions
function getSessions() {

    const sessions = localStorage.getItem("learningSessions");

    if (sessions === null) {
        return [];
    }

    return JSON.parse(sessions);
}

// Save a new session
function saveSession(session, userId) {

    const requests = getRequests();

    const request = requests.find(
        (request) => request.id === session.exchangeRequestId
    );

    // Allow only accepted requests
    if (!request || request.status !== "Accepted") {
        return false;
    }

    // Only the request sender can initiate scheduling
    if (request.senderId !== userId) {
        return false;
    }

    // Save session
    const sessions = getSessions();

    sessions.push(session);

    localStorage.setItem(
        "learningSessions",
        JSON.stringify(sessions)
    );

    return true;
}

export { getSessions, saveSession };