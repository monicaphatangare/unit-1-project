// Contains business rules for exchange requests and completion.

// Get all exchange requests from LocalStorage
function getRequests() {
    const data = localStorage.getItem("exchangeRequests");

    if (data === null) {
        return [];
    }

    return JSON.parse(data);
}

// Find an active request for the same learner, provider and skill
function getActiveRequest(senderId, receiverId, skillToLearn) {
    const requests = getRequests();

    const searchedSkill = skillToLearn.trim().toLowerCase();

    return requests.find(request => {
        const sameLearner = request.senderId === senderId;

        const sameProvider = request.receiverId === receiverId;

        const sameSkill = (request.skillToLearn || "")
            .trim()
            .toLowerCase() === searchedSkill;

        const active =
            request.status === "Pending" ||
            request.status === "Accepted";

        // All conditions must match
        return sameLearner &&
               sameProvider &&
               sameSkill &&
               active;
    });
}

// Check whether an active duplicate request exists
function isDuplicateRequest(senderId, receiverId, skillToLearn) {
    if (getActiveRequest(senderId, receiverId, skillToLearn)) {
        return true;
    } else {
        return false;
    }
}

// Save a new exchange request
function saveRequest(request) {
    // Check duplicates again before saving
    if (isDuplicateRequest(
        request.senderId,
        request.receiverId,
        request.skillToLearn
    )) {
        throw new Error("Duplicate exchange request.");
    }

    const requests = getRequests();

    requests.push(request);

    localStorage.setItem(
        "exchangeRequests",
        JSON.stringify(requests)
    );
}

// Accept or reject a pending request
function updateRequestStatus(requestId, userId, status) {
    const requests = getRequests();

    const request = requests.find(
        item => item.id === requestId
    );

    // Only receiver can accept or reject a pending request
    if (!request ||
        request.receiverId !== userId ||
        request.status !== "Pending") {

        return false;
    }

    // Validate new status
    if (status !== "Accepted" && status !== "Rejected") {
        return false;
    }

    request.status = status;

    localStorage.setItem(
        "exchangeRequests",
        JSON.stringify(requests)
    );

    return true;
}

// Calculate session end time in milliseconds
function getSessionEndTime(session) {
    const duration = Number(session.duration);

    if (![30, 60, 90, 120].includes(duration)) {
        return NaN;
    }

    const startTime = new Date(
        session.date + "T" + session.time
    );

    // Each minute contains 60,000 milliseconds
    return startTime.getTime() + duration * 60000;
}

// Check whether an exchange can be completed
function canCompleteExchange(requestId, userId) {
    const request = getRequests().find(
        item => item.id === requestId
    );

    // Only learner can complete an accepted exchange
    if (!request ||
        request.senderId !== userId ||
        request.status !== "Accepted") {

        return false;
    }

    const sessions = JSON.parse(
        localStorage.getItem("learningSessions") || "[]"
    );

    // Ignore cancelled sessions
    const exchangeSessions = sessions.filter(
        session =>
            session.exchangeRequestId === requestId &&
            session.status !== "Cancelled"
    );

    // At least one non-cancelled session is required
    if (exchangeSessions.length === 0) {
        return false;
    }

    // All sessions must have ended
    return exchangeSessions.every(
        session => getSessionEndTime(session) <= Date.now()
    );
}

// Complete an accepted exchange
function completeExchangeRequest(requestId, userId) {
    if (!canCompleteExchange(requestId, userId)) {
        return false;
    }

    const requests = getRequests();

    const request = requests.find(
        item => item.id === requestId
    );

    request.status = "Completed";
    request.completedDate = new Date().toISOString();

    localStorage.setItem(
        "exchangeRequests",
        JSON.stringify(requests)
    );

    return true;
}

export {
    getRequests,
    getActiveRequest,
    isDuplicateRequest,
    saveRequest,
    updateRequestStatus,
    getSessionEndTime,
    canCompleteExchange,
    completeExchangeRequest
};