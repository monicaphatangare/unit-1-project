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
        request.status === "Pending"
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
// Update request status
function updateRequestStatus(requestId, userId, status) {
    const requests = getRequests();

    const request = requests.find(
        (request) => request.id === requestId
    );

    // Check request exists

    if (!request) {
        return false;
    }

    // Only receiver can update status

    if (request.receiverId !== userId) {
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

// Schedule learning session

function scheduleSession(requestId, userId, sessionDate) {

    const requests  = getRequests();
    const request = requests.find(
        (request) => request.id === requestId
    );

    if(!request || request.status !== "Accepted") {
        return false;
    }

    if(!sessionDate || new Date(sessionDate).getTime() <= Date.now() ||
        isNaN(new Date(sessionDate).getTime())) {
            return false;
    }

    request.sessionDate = new Date(sessionDate).toISOString();

    localStorage.setItem("exchangeRequest", JSON.stringify(requests)
    );
    return true;
}

export { getRequests, isDuplicateRequest, saveRequest, updateRequestStatus, scheduleSession};