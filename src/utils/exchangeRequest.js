// Get existing requests from LocalStorage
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

export { getRequests, isDuplicateRequest, saveRequest };