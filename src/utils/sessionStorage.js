import { getRequests } from "./exchangeRequest";

// Get all sessions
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

    if (!request || request.status !== "Accepted") {
        return false;
    }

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

// Cancel a session
function cancelSession(sessionId, userId) {

    const sessions = getSessions();

    const session = sessions.find(
        (session) => session.id === sessionId
    );

    // Only scheduled sessions can be cancelled
    if (!session || session.status !== "Scheduled") {
        return false;
    }

    // Only participants can cancel
    if (session.teacherId !== userId &&
        session.learnerId !== userId) {
        return false;
    }

    session.status = "Cancelled";

    localStorage.setItem(
        "learningSessions",
        JSON.stringify(sessions)
    );

    return true;
}

// Reschedule a session
function rescheduleSession(sessionId, userId, date, time, duration) {

    const sessions = getSessions();

    const session = sessions.find(
        (session) => session.id === sessionId
    );

    // Only scheduled sessions can be rescheduled
    if (!session || session.status !== "Scheduled") {
        return false;
    }

    // Only participants can reschedule
    if (session.teacherId !== userId &&
        session.learnerId !== userId) {
        return false;
    }

    // Validate new date and time
    const newDate = new Date(date + "T" + time);

    if (isNaN(newDate.getTime()) || newDate <= new Date()) {
        return false;
    }

    // Validate duration
    if (![30, 60, 90, 120].includes(Number(duration))) {
        return false;
    }

    // Update session details
    session.date = date;
    session.time = time;
    session.duration = Number(duration);

    localStorage.setItem(
        "learningSessions",
        JSON.stringify(sessions)
    );

    return true;
}

export {
    getSessions,
    saveSession,
    cancelSession,
    rescheduleSession
};