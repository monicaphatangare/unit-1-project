import { getRequests } from "./exchangeRequest";

// Get all sessions
function getSessions() {

    const sessions = localStorage.getItem("learningSessions");

    if (sessions === null) {
        return [];
    }

    return JSON.parse(sessions);
}

// Save session
function saveSession(session, userId) {

    const requests = getRequests();

    const request = requests.find(
        (request) => request.id === session.exchangeRequestId
    );

    // Only accepted requests can be scheduled
    if (!request || request.status !== "Accepted") {
        return false;
    }

    // Only sender can schedule session
    if (request.senderId !== userId) {
        return false;
    }

    const sessions = getSessions();

    sessions.push(session);

    localStorage.setItem(
        "learningSessions",
        JSON.stringify(sessions)
    );

    return true;
}

export { getSessions, saveSession };