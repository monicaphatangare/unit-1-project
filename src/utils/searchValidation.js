// Validate search input as the user types

function validateSearch(value) {
    // Allow empty search
    if (value === "") {
        return "";
    }

    // Check maximum length
    if (value.length > 50) {
        return "Maximum 50 characters are allowed.";
    }

    // Prevent leading and trailing spaces
    if (value !== value.trim()) {
        return "Spaces are not allowed at the beginning or end.";
    }

    // Allow .NET and its partial spelling while typing
    if ([".", ".n", ".ne", ".net"].includes(value.toLowerCase())) {
        return "";
    }

    // Search must start with a letter
    if (!/^[a-zA-Z]/.test(value)) {
        return "Search must start with a letter.";
    }

    // Allow letters, numbers and selected special characters
    if (/[^a-zA-Z0-9 #.+]/.test(value)) {
        return "Only letters, numbers, spaces, #, . and + are allowed.";
    }

    // Prevent consecutive spaces
    if (value.includes("  ")) {
        return "Multiple consecutive spaces are not allowed.";
    }

    return "";
}

// Validate skills before saving to profile
function validateSkill(value) {
    if (!value.trim()) {
        return "Please enter a skill.";
    }

    // Do not allow incomplete .NET skill names
    if ([".", ".n", ".ne"].includes(value.toLowerCase())) {
        return "Please enter a complete skill name.";
    }

    // None is reserved for optional teaching skill
    if (value.toLowerCase() === "none") {
        return "None is reserved for no offered skill.";
    }

    // Reuse search validation
    return validateSearch(value);
}

export { validateSkill };

export default validateSearch;