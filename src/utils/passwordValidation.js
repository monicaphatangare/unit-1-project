// Validate password requirements
function validatePassword(password) {

    if (password.length < 8) {
        return "Password must contain at least 8 characters.";
    }

    if (!/[A-Z]/.test(password)) {
        return "Password must contain one uppercase letter.";
    }

    if (!/[!@#$%^&*(),.?":{}|<>_+=~`;\[\]\\/-]/.test(password)) {
        return "Password must contain one special character.";
    }

    return "";
}

export default validatePassword;