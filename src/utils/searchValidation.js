// Validate search input
function validateSearch(value) {

    // Allow empty search
    if (value === "") {
        return "";
    }

    // Check maximum length
    if (value.length > 50) {
        return "Maximum 50 characters are allowed.";
    }

    // Check leading and trailing spaces
    if (value !== value.trim()) {
        return "Spaces are not allowed at the beginning or end.";
    }

    // Allow .NET while typing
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

    return "";
}

// NEW - Validate skill before adding to profile
function validateSkill(value) {

    // Skill cannot be empty
    if (value.trim() === "") {
        return "Please enter a skill.";
    }

    // Do not allow incomplete .NET skill
    if ([".", ".n", ".ne"].includes(value.toLowerCase())) {
        return "Please enter a complete skill name.";
    }

    // Reuse existing search validation
    return validateSearch(value);
}

export { validateSkill };

export default validateSearch;