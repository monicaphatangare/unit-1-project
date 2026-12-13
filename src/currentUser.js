import {
    getUsers,
    getCurrentUserId
} from "./utils/userStorage";

// Get current user from LocalStorage
function getCurrentUser() {

    const userId = getCurrentUserId();

    const users = getUsers();

    return users.find(user => user.id === userId);
}

// Store current user
let currentUser = getCurrentUser();

// NEW - Refresh current user after profile update
function refreshCurrentUser() {

    currentUser = getCurrentUser();

    return currentUser;
}

export { refreshCurrentUser };

export { currentUser as default };