function validateSearch(value) {

    // Allow empty search
    if (value === "") {
        return "";
    }

    // Maximum 50 characters
    if (value.length > 50) {
        return "Maximum 50 characters allowed.";
    }

    // No spaces at the beginning or end
    if (value !== value.trim()) {
        return "No spaces allowed at the beginning or end.";
    }

    // First character must be a letter
    if (!/^[a-zA-Z]/.test(value)) {
        return "Search must start with a letter.";
    }

    // Allow only letters, numbers, spaces, #, . and +
    if (/[^a-zA-Z0-9 #.+]/.test(value)) {
        return "Only letters, numbers, spaces, #, . and + are allowed.";
    }

    // No multiple spaces between words
    if (value.includes("  ")) {
        return "Only one space allowed between words.";
    }

    return "";
}

export default validateSearch;