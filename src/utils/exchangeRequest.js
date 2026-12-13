// Get all exchange requests from LocalStorage
function getRequests() {

    const requests = localStorage.getItem("exchangeRequests");

    if (requests === null) {
        return [];
    }

    return JSON.parse(requests);
}


// Check for duplicate active exchange requests
function isDuplicateRequest(senderId, receiverId, skillToLearn) {

    const requests = getRequests();

    const existingRequest = requests.find(request =>

        request.senderId === senderId &&

        request.receiverId === receiverId &&

        request.skillToLearn.toLowerCase() ===
            skillToLearn.toLowerCase() &&

        (request.status === "Pending" ||
         request.status === "Accepted")
    );

    if (existingRequest) {

        return true;

    } else {

        return false;
    }
}


// Save exchange request in LocalStorage
function saveRequest(request) {

    const requests = getRequests();

    // Prevent duplicate active requests
    if (isDuplicateRequest(
        request.senderId,
        request.receiverId,
        request.skillToLearn
    )) {
        throw new Error("Duplicate exchange request.");
    }

    requests.push(request);

    localStorage.setItem(
        "exchangeRequests",
        JSON.stringify(requests)
    );
}


// Accept or reject incoming request
function updateRequestStatus(requestId, userId, status) {

    const requests = getRequests();

    const request = requests.find(
        item => item.id === requestId
    );

    // Check request exists
    if (!request) {
        return false;
    }

    // Only receiver can accept or reject
    if (request.receiverId !== userId) {
        return false;
    }

    // Only pending requests can be processed
    if (request.status !== "Pending") {
        return false;
    }

    // Validate new status
    if (status !== "Accepted" &&
        status !== "Rejected") {

        return false;
    }

    // Update request status
    request.status = status;

    localStorage.setItem(
        "exchangeRequests",
        JSON.stringify(requests)
    );

    return true;
}


// Calculate learning session end time
function getSessionEndTime(session) {

    const startTime = new Date(
        session.date + "T" + session.time
    );

    const duration = Number(session.duration);

    // Validate session duration
    if (![30, 60, 90, 120].includes(duration)) {
        return NaN;
    }

    return startTime.getTime() + duration * 60000;
}


// Check whether exchange can be completed
function canCompleteExchange(requestId, userId) {

    const requests = getRequests();

    const request = requests.find(
        item => item.id === requestId
    );

    // Check request exists
    if (!request) {
        return false;
    }

    // Only learner can complete exchange
    if (request.senderId !== userId) {
        return false;
    }

    // Only accepted exchanges can be completed
    if (request.status !== "Accepted") {
        return false;
    }

    // Get learning sessions
    const data = localStorage.getItem("learningSessions");

    let sessions = [];

    if (data !== null) {
        sessions = JSON.parse(data);
    }

    // Get non-cancelled sessions for this exchange
    const exchangeSessions = sessions.filter(session =>

        session.exchangeRequestId === requestId &&

        session.status !== "Cancelled"
    );

    // At least one session must exist
    if (exchangeSessions.length === 0) {
        return false;
    }

    // All non-cancelled sessions must have ended
    const allSessionsEnded = exchangeSessions.every(
        session => getSessionEndTime(session) <= Date.now()
    );

    return allSessionsEnded;
}


// Complete accepted exchange
function completeExchangeRequest(requestId, userId) {

    if (!canCompleteExchange(requestId, userId)) {
        return false;
    }

    const requests = getRequests();

    const request = requests.find(
        item => item.id === requestId
    );

    // Update exchange status
    request.status = "Completed";

    request.completedDate = new Date().toISOString();

    // Save updated requests
    localStorage.setItem(
        "exchangeRequests",
        JSON.stringify(requests)
    );

    return true;
}


// Cancel accepted exchange
function cancelExchangeRequest(requestId, userId) {

    const requests = getRequests();

    // Find exchange request
    const request = requests.find(
        item => item.id === requestId
    );

    // Check request exists
    if (!request) {
        return false;
    }

    // Only learner or provider can cancel
    if (request.senderId !== userId &&
        request.receiverId !== userId) {

        return false;
    }

    // Only accepted exchanges can be cancelled
    if (request.status !== "Accepted") {
        return false;
    }

    // Get learning sessions
    const data = localStorage.getItem("learningSessions");

    let sessions = [];

    if (data !== null) {
        sessions = JSON.parse(data);
    }

    const cancelledDate = new Date().toISOString();

    // Cancel unfinished sessions for this exchange
    const updatedSessions = sessions.map(session => {

        if (session.exchangeRequestId === requestId &&
            session.status === "Scheduled" &&
            getSessionEndTime(session) > Date.now()) {

            return {
                ...session,
                status: "Cancelled",
                cancelledBy: userId,
                cancelledDate: cancelledDate
            };

        } else {

            return session;
        }
    });

    // Update exchange status
    request.status = "Cancelled";

    request.cancelledBy = userId;

    request.cancelledDate = cancelledDate;

    // Save updated sessions
    localStorage.setItem(
        "learningSessions",
        JSON.stringify(updatedSessions)
    );

    // Save updated requests
    localStorage.setItem(
        "exchangeRequests",
        JSON.stringify(requests)
    );

    return true;
}


// Export functions
export {
    getRequests,
    isDuplicateRequest,
    saveRequest,
    updateRequestStatus,
    getSessionEndTime,
    canCompleteExchange,
    completeExchangeRequest,
    cancelExchangeRequest
};