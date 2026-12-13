// Validate search input
function validateSearch(value) {

    // Allow empty search
    if (value === "") {
        return "";
    }

    // Maximum 50 characters
    if (value.length > 50) {
        return "Search cannot exceed 50 characters.";
    }

    // Do not allow leading or trailing spaces
    if (value !== value.trim()) {
        return "Spaces are not allowed at the beginning or end.";
    }

    // Allow .NET, including while the user is typing
    if ([".", ".n", ".ne", ".net"].includes(value.toLowerCase())) {
        return "";
    }

    // Search must start with a letter
    if (!/^[a-zA-Z]/.test(value)) {
        return "Search must start with a letter.";
    }

    // Allow only letters, numbers, spaces, #, . and +
    if (/[^a-zA-Z0-9 #.+]/.test(value)) {
        return "Only letters, numbers, spaces, #, . and + are allowed.";
    }

    // Do not allow consecutive spaces
    if (value.includes("  ")) {
        return "Multiple consecutive spaces are not allowed.";
    }

    // No validation error
    return "";
}

export default validateSearch;