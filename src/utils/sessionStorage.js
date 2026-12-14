// Contains business rules for managing learning sessions.

import {
    getRequests,
    getSessionEndTime
} from "./exchangeRequest.js";

// Get all learning sessions from LocalStorage
function getSessions() {
    const data = localStorage.getItem("learningSessions");

    if (data === null) {
        return [];
    }

    return JSON.parse(data);
}

// Check whether the related exchange is still accepted
function isActiveExchange(requestId) {
    return getRequests().some(
        r => r.id === requestId && r.status === "Accepted"
    );
}

// Save a new learning session
function saveSession(session, userId) {
    const request = getRequests().find(
        r => r.id === session.exchangeRequestId
    );

    // Only learner can schedule an accepted exchange
    if (!request ||
        request.status !== "Accepted" ||
        request.senderId !== userId) {

        return false;
    }

    // Validate participants and learning skill
    if (session.learnerId !== request.senderId ||
        session.teacherId !== request.receiverId ||
        session.skill !== request.skillToLearn) {

        return false;
    }

    // Validate future date and duration
    if (!(new Date(
        session.date + "T" + session.time
    ).getTime() > Date.now()) ||
        ![30, 60, 90, 120].includes(Number(session.duration))) {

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

// Check whether a session can be cancelled or rescheduled
function canChangeSession(session, userId) {
    if (!session || session.status !== "Scheduled") {
        return false;
    }

    // Only session participants can make changes
    if (session.teacherId !== userId &&
        session.learnerId !== userId) {

        return false;
    }

    // Session must not have ended
    if (!(getSessionEndTime(session) > Date.now())) {
        return false;
    }

    return isActiveExchange(session.exchangeRequestId);
}

// Cancel an individual session, not the entire exchange
function cancelSession(sessionId, userId) {
    const sessions = getSessions();

    const session = sessions.find(
        s => s.id === sessionId
    );

    if (!canChangeSession(session, userId)) {
        return false;
    }

    // Retain cancelled session in history
    session.status = "Cancelled";
    session.cancelledBy = userId;
    session.cancelledDate = new Date().toISOString();

    localStorage.setItem(
        "learningSessions",
        JSON.stringify(sessions)
    );

    return true;
}

// Reschedule an existing session
function rescheduleSession(sessionId, userId, date, time, duration) {
    const sessions = getSessions();

    const session = sessions.find(
        s => s.id === sessionId
    );

    if (!canChangeSession(session, userId)) {
        return false;
    }

    // Validate new date, time and duration
    if (!(new Date(date + "T" + time).getTime() > Date.now()) ||
        ![30, 60, 90, 120].includes(Number(duration))) {

        return false;
    }

    // Update the existing session instead of creating a new one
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
    rescheduleSession,
    isActiveExchange
};