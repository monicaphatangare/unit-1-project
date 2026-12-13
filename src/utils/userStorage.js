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

        const profile = { ...user };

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

// Save new registered user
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

// Validate login password
async function validateLogin(user, password) {

    const users = getRegisteredUsers();

    const registeredUser = users.find(
        u => u.id === user.id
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

// Save logged-in user's ID
function loginUser(userId) {

    localStorage.setItem(
        "currentUserId",
        JSON.stringify(userId)
    );
}

// Get logged-in user's ID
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

    localStorage.removeItem("currentUserId");
}

// NEW - Update logged-in user's profile
function updateUserProfile(userId, profile) {

    // User can update only their own profile
    if (userId !== getCurrentUserId()) {
        return false;
    }

    const users = getRegisteredUsers();

    // Find user by ID
    const user = users.find(u => u.id === userId);

    if (user) {

        // Update personal information
        user.firstName = profile.firstName.trim();
        user.lastName = profile.lastName.trim();

        user.name = user.firstName + " " + user.lastName;

        // Update professional information
        user.designation = profile.designation;
        user.location = profile.location;
        user.bio = profile.bio;
        user.linkedIn = profile.linkedIn;

        // Update skills
        user.teach = profile.teach;
        user.learn = profile.learn;

        // Update availability
        user.timeZone = profile.timeZone;
        user.availability = profile.availability;

        // Save updated users in LocalStorage
        localStorage.setItem(
            "registeredUsers",
            JSON.stringify(users)
        );

        return true;

    } else {

        return false;
    }
}

// Export functions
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