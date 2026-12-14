// Loads the profile of the currently logged-in user.

import {
    getUsers,
    getCurrentUserId
} from "./utils/userStorage";

// Find the profile using the saved login ID.

function getCurrentUser() {
    const userId = getCurrentUserId();
    const users = getUsers();

    const user = users.find(item => item.id === userId);

    if (user) {
        return user;
    } else {
        return null;
    }
}

// Shared logged-in user information

let currentUser = getCurrentUser();

// Reload profile information after a successful edit.

function refreshCurrentUser() {
    currentUser = getCurrentUser();
    return currentUser;
}

export { refreshCurrentUser, currentUser as default };