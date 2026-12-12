// Get all requests from LocalStorage
function getRequests() {

    const requests = localStorage.getItem("exchangeRequests");

    if (requests === null) {
        return [];
    }

    return JSON.parse(requests);
}

// Check for duplicate pending requests
function isDuplicateRequest(senderId, receiverId, skillToTeach, skillToLearn) {

    const requests = getRequests();

    return requests.some((request) =>
        request.senderId === senderId &&
        request.receiverId === receiverId &&
        request.skillToTeach === skillToTeach &&
        request.skillToLearn === skillToLearn &&
        (
            request.status === "Pending" ||
            request.status === "Accepted"
        )
    );
}

// Save exchange request in LocalStorage
function saveRequest(request) {

    const requests = getRequests();

    requests.push(request);

    localStorage.setItem(
        "exchangeRequests",
        JSON.stringify(requests)
    );
}

// Update Accept or reject request status

function updateRequestStatus(requestId, userId, status) {
    const requests = getRequests();

    const request = requests.find(
        (request) => request.id === requestId
    );

    // Check request exists

    if (!request || request.receiverId !== userId) {
        return false;
    }

    // Only pending requests can be processed

    if (request.status !== "Pending") {
        return false;
    }

    // Validate new status
    if (status !== "Accepted" && status !== "Rejected") {
        return false;
    }

    // Update status

    request.status = status;

    localStorage.setItem("exchangeRequests", JSON.stringify(requests)
    );   

    return true;

}

// Story 8 - Calculate session end time
function getSessionEndTime(session) {

    const startTime = new Date(
        session.date + "T" + session.time
    );

    const duration = Number(session.duration);

    if (![30, 60, 90, 120].includes(duration)) {
        return NaN;
    }

    return startTime.getTime() + duration * 60000;
}

// Check whether an exchange can be completed

function canCompleteExchange(requestId, userId) {

    const requests  = getRequests();
    const request = requests.find(
        (request) => request.id === requestId
    );

    if(!request || request.status !== "Accepted" ||
        request.senderId !== userId) {
        return false;
    }

    const sessions = JSON.parse(
        localStorage.getItem("learningSessions") || "[]"
    );

    // Get non-cancelled sessions for this request

    const exchangeSessions = sessions.filter(
        (session) =>
            session.exchangeRequestId === requestId &&
            session.status !== "Cancelled"
    );
    
    // At least one session is required
    if (exchangeSessions.length === 0) {
        return false;
    }

    // All non-cancelled sessions must have ended
    return exchangeSessions.every(
        (session) => getSessionEndTime(session) <= Date.now()
    );
}

// Complete exchange request

function completeExchangeRequest(requestId, userId) {

    if (!canCompleteExchange(requestId, userId)) {
        return false;
    }

    const requests = getRequests();

    const request = requests.find(
        (request) => request.id === requestId
    );

    request.status = "Completed";
    request.completedDate = new Date().toISOString();

    localStorage.setItem(
        "exchangeRequests",
        JSON.stringify(requests)
    );

    return true;
}

export { getRequests, isDuplicateRequest, saveRequest, updateRequestStatus, getSessionEndTime, canCompleteExchange, completeExchangeRequest};