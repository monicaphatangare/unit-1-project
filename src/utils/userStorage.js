// Reads and updates accounts, login information and profiles.

// Get registered users from LocalStorage
function getRegisteredUsers() {
    const data = localStorage.getItem("registeredUsers");

    if (data === null) {
        return [];
    }

    return JSON.parse(data);
}

// Get user profiles without exposing password hashes
function getUsers() {
    const users = getRegisteredUsers();

    return users.map(user => {
        const profile = { ...user };

        delete profile.passwordHash;

        return profile;
    });
}

// Convert password into a hash using Web Crypto API.
// This is for learning, not production authentication.
async function hashPassword(password) {
    const data = new TextEncoder().encode(password);

    const hash = await crypto.subtle.digest("SHA-256", data);

    // Convert hash bytes into readable text
    const bytes = Array.from(new Uint8Array(hash));

    const hex = bytes.map(
        byte => byte.toString(16).padStart(2, "0")
    );

    return hex.join("");
}

// Save a new user if email is not already registered
function saveUser(user) {
    const users = getRegisteredUsers();

    const existingUser = users.find(
        u => u.email.toLowerCase() === user.email.toLowerCase()
    );

    if (existingUser) {
        return false;
    } else {
        users.push(user);

        localStorage.setItem(
            "registeredUsers",
            JSON.stringify(users)
        );

        return true;
    }
}

// Validate login by comparing password hashes
async function validateLogin(user, password) {
    const users = getRegisteredUsers();

    const registeredUser = users.find(
        item => item.id === user.id
    );

    if (registeredUser) {
        const passwordHash = await hashPassword(password);

        if (registeredUser.passwordHash === passwordHash) {
            return true;
        } else {
            return false;
        }
    } else {
        return false;
    }
}

// Save logged-in user ID
function loginUser(userId) {
    localStorage.setItem(
        "currentUserId",
        JSON.stringify(userId)
    );
}

// Get logged-in user ID
function getCurrentUserId() {
    const data = localStorage.getItem("currentUserId");

    if (data === null) {
        return null;
    } else {
        return JSON.parse(data);
    }
}

// Remove login information without removing user data
function logoutUser() {
    localStorage.removeItem("currentUserId");
}

// Update existing user profile
function updateUserProfile(userId, profile) {
    // User can update only their own profile
    if (userId !== getCurrentUserId()) {
        return false;
    }

    const users = getRegisteredUsers();

    const user = users.find(u => u.id === userId);

    if (!user) {
        return false;
    }

    // Update editable fields only

    user.firstName = profile.firstName.trim();
    user.lastName = profile.lastName.trim();
    user.name = user.firstName + " " + user.lastName;

    user.designation = profile.designation;
    user.location = profile.location;
    user.bio = profile.bio;
    user.linkedIn = profile.linkedIn;

    user.teach = profile.teach;
    user.learn = profile.learn;

    user.timeZone = profile.timeZone;
    user.availability = profile.availability;

    // Save updated users without changing email or password

    localStorage.setItem(
        "registeredUsers",
        JSON.stringify(users)
    );

    return true;
}

export {
    getRegisteredUsers,
    getUsers,
    hashPassword,
    saveUser,
    validateLogin,
    loginUser,
    getCurrentUserId,
    logoutUser,
    updateUserProfile
};