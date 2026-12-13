// Get registered users from LocalStorage
function getRegisteredUsers() {

    const data = localStorage.getItem("registeredUsers");

    if (data === null) {
        return [];
    }

    return JSON.parse(data);
}


// Get user profiles without password information
function getUsers() {

    const users = getRegisteredUsers();

    return users.map(user => {

        // Create a copy of the user
        const profile = { ...user };

        // Remove password hash from the profile
        delete profile.passwordHash;

        return profile;
    });
}


// Convert password into a hash
async function hashPassword(password) {

    const data = new TextEncoder().encode(password);

    const hash = await crypto.subtle.digest("SHA-256", data);

    return Array.from(new Uint8Array(hash))
        .map(byte => byte.toString(16).padStart(2, "0"))
        .join("");
}


// Save new user in LocalStorage
function saveUser(user) {

    const users = getRegisteredUsers();

    // Check whether email already exists
    const existingUser = users.find(
        u => u.email.toLowerCase() === user.email.toLowerCase()
    );

    if (existingUser) {

        return false;

    } else {

        // Add new user to the array
        users.push(user);

        // Save updated users in LocalStorage
        localStorage.setItem(
            "registeredUsers",
            JSON.stringify(users)
        );

        return true;
    }
}


// Validate login password
async function validateLogin(user, password) {

    const users = getRegisteredUsers();

    // Find registered user by ID
    const registeredUser = users.find(
        u => u.id === user.id
    );

    // Check whether user exists
    if (registeredUser) {

        // Convert entered password into a hash
        const passwordHash = await hashPassword(password);

        // Compare entered and stored password hashes
        if (registeredUser.passwordHash === passwordHash) {

            return true;

        } else {

            return false;
        }

    } else {

        // User does not exist
        return false;
    }
}


// Save logged-in user's ID in LocalStorage
function loginUser(userId) {

    localStorage.setItem(
        "currentUserId",
        JSON.stringify(userId)
    );
}


// Get logged-in user's ID from LocalStorage
function getCurrentUserId() {

    const data = localStorage.getItem("currentUserId");

    if (data === null) {

        return null;

    } else {

        return JSON.parse(data);
    }
}


// Logout user
function logoutUser() {

    // Remove only logged-in user's information
    localStorage.removeItem("currentUserId");
}


// Export functions to use in other components
export {
    getRegisteredUsers,
    getUsers,
    hashPassword,
    saveUser,
    validateLogin,
    loginUser,
    getCurrentUserId,
    logoutUser
};