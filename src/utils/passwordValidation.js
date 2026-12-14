// Checks registration password requirements

function validatePassword(password) {
    // Check minimum password length
    if (password.length < 8) {
        return "Password must contain at least 8 characters.";
    }

    // Check for an uppercase letter
    if (!/[A-Z]/.test(password)) {
        return "Password must contain an uppercase letter.";
    }

    // Check for a special character
    if (!/[^a-zA-Z0-9\s]/.test(password)) {
        return "Password must contain a special character.";
    }

    // Empty string means password is valid
    return "";
}

export default validatePassword;