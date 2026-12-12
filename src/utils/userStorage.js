// Get registered users from LocalStorage
function getRegisteredUsers() {

    const users = localStorage.getItem("registeredUsers");

    return users ? JSON.parse(users) : [];
}

// Convert password into a hash
async function hashPassword(password) {

    const data = new TextEncoder().encode(password);

    const hash = await crypto.subtle.digest("SHA-256", data);

    return Array.from(new Uint8Array(hash))
        .map((byte) => byte.toString(16).padStart(2, "0"))
        .join("");
}

// Save registered user
function saveUser(user) {

    const users = getRegisteredUsers();

    users.push(user);

    localStorage.setItem(
        "registeredUsers",
        JSON.stringify(users)
    );
}

export {
    getRegisteredUsers,
    hashPassword,
    saveUser
};