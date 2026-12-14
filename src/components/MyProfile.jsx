// Lets users edit personal information, skills and availability.

import { useState } from "react";
import currentUser from "../currentUser";
import { updateUserProfile } from "../utils/userStorage";
import { validateSkill } from "../utils/searchValidation";

import "./MyProfile.css";

function MyProfile({ onProfileUpdate }) {
    // Get the saved profile information
    function getProfile() {
        return {
            firstName: currentUser.firstName ||
                currentUser.name.split(" ")[0],

            lastName: currentUser.lastName ||
                currentUser.name.split(" ").slice(1).join(" "),

            email: currentUser.email,
            designation: currentUser.designation || "",
            location: currentUser.location || "",
            bio: currentUser.bio || "",
            linkedIn: currentUser.linkedIn || "",
            teach: currentUser.teach || "",
            learn: currentUser.learn || "",

            timeZone: currentUser.timeZone ||
                Intl.DateTimeFormat().resolvedOptions().timeZone,

            availability: currentUser.availability || []
        };
    }

    // Keep unsaved changes in React state
    const [profile, setProfile] = useState(getProfile);

    // Control editing mode
    const [editing, setEditing] = useState(false);

    // Store newly entered skills
    const [teachSkill, setTeachSkill] = useState("");
    const [learnSkill, setLearnSkill] = useState("");

    // Store messages
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    // Update only the selected profile field
    function handleChange(event) {
        const name = event.target.name;
        const value = event.target.value;

        setProfile({
            ...profile,
            [name]: value
        });

        setError("");
    }

    // Enable editing
    function editProfile() {
        setProfile(getProfile());
        setEditing(true);
        setError("");
        setSuccess("");
    }

    // Discard unsaved changes
    function cancelEdit() {
        setProfile(getProfile());
        setEditing(false);
        setTeachSkill("");
        setLearnSkill("");
        setError("");
        setSuccess("");
    }

    // Convert comma-separated skills into an array
    function getSkills(field) {
        const skills = profile[field].split(",");

        return skills
            .map(skill => skill.trim())
            .filter(skill => skill !== "");
    }

    // Common function to add teaching or learning skills
    function addSkill(field, value, clearInput) {
        const validationError = validateSkill(value);
        const skills = getSkills(field);

        if (validationError) {
            setError(validationError);
        } else if (skills.some(
            skill => skill.toLowerCase() === value.toLowerCase()
        )) {
            setError("Skill already exists.");
        } else {
            // Add skill and convert array back into a string
            setProfile({
                ...profile,
                [field]: [...skills, value].join(", ")
            });

            clearInput("");
            setError("");
        }
    }

    // Remove teaching or learning skill
    function removeSkill(field, skill) {
        const updatedSkills = getSkills(field).filter(
            item => item !== skill
        );

        setProfile({
            ...profile,
            [field]: updatedSkills.join(", ")
        });

        setError("");
    }

    // Add an empty availability row
    function addAvailability() {
        const newSlot = {
            day: "Monday",
            startTime: "",
            endTime: ""
        };

        setProfile({
            ...profile,
            availability: [
                ...profile.availability,
                newSlot
            ]
        });
    }

    // Update only the selected availability row
    function updateAvailability(index, name, value) {
        const slots = profile.availability.map((slot, i) => {
            if (i === index) {
                return {
                    ...slot,
                    [name]: value
                };
            } else {
                return slot;
            }
        });

        setProfile({
            ...profile,
            availability: slots
        });

        setError("");
    }

    // Remove selected availability row
    function removeAvailability(index) {
        const slots = profile.availability.filter(
            (slot, i) => i !== index
        );

        setProfile({
            ...profile,
            availability: slots
        });

        setError("");
    }

    // Validate and save profile changes
    function handleSave(event) {
        event.preventDefault();

        if (!editing) {
            return;
        }

        setError("");
        setSuccess("");

        // Validate mandatory fields
        if (!profile.firstName.trim() ||
            !profile.lastName.trim()) {

            setError("First name and last name are required.");
            return;
        }

        // Validate name length
        if (profile.firstName.trim().length > 50 ||
            profile.lastName.trim().length > 50) {

            setError("Names must not exceed 50 characters.");
            return;
        }

        // Validate optional LinkedIn URL
        if (profile.linkedIn) {
            try {
                const url = new URL(profile.linkedIn);

                if (url.protocol !== "https:" ||
                    (url.hostname !== "linkedin.com" &&
                    !url.hostname.endsWith(".linkedin.com"))) {

                    throw new Error();
                }
            } catch {
                setError("Please enter a valid LinkedIn URL.");
                return;
            }
        }

        // Validate time zone
        try {
            new Intl.DateTimeFormat("en-US", {
                timeZone: profile.timeZone
            });
        } catch {
            setError("Please enter a valid time zone.");
            return;
        }

        // Validate availability times
        const invalidAvailability = profile.availability.some(
            slot =>
                !slot.startTime ||
                !slot.endTime ||
                slot.endTime <= slot.startTime
        );

        if (invalidAvailability) {
            setError(
                "Availability end time must be after start time."
            );
            return;
        }

        // Check for entered but unsaved skills
        if (teachSkill.trim() || learnSkill.trim()) {
            setError(
                "Please add or clear the entered skill before saving."
            );
            return;
        }

        try {
            // Save updated profile
            if (updateUserProfile(currentUser.id, profile)) {
                onProfileUpdate();

                setProfile(getProfile());
                setEditing(false);

                setSuccess("Profile updated successfully.");
            } else {
                setError("Unable to update profile.");
            }
        } catch {
            setError("Unable to save profile. Please try again.");
        }
    }

    // Reusable function to display input fields
    // Email is always read-only
    function field(name, label, type = "text") {
        return (
            <div key={name}>
                <label htmlFor={name}>{label}</label>

                <input
                    id={name}
                    name={name}
                    type={type}
                    value={profile[name]}
                    onChange={handleChange}
                    readOnly={!editing || name === "email"}
                />
            </div>
        );
    }

    // Reuse this function for teaching and learning skill sections
    function skillSection(fieldName, title, value, setter) {
        const skills = getSkills(fieldName);

        return (
            <section className="profile-section">
                <h2>{title}</h2>

                {/* Display existing skills */}

                <div className="skill-list">
                    {skills.map(skill => (
                        <span className="skill-tag" key={skill}>
                            {skill}

                            {/* Delete icon visible in edit mode */}

                            {editing && (
                                <button
                                    type="button"
                                    className="delete-skill"
                                    title="Remove skill"
                                    aria-label={"Remove " + skill}
                                    onClick={() =>
                                        removeSkill(fieldName, skill)
                                    }
                                >
                                    &times;
                                </button>
                            )}
                        </span>
                    ))}
                </div>

                {skills.length === 0 && (
                    <p>No skills added.</p>
                )}

                {/* Add new skill */}

                {editing && (
                    <div className="skill-input">
                        <input
                            aria-label={title}
                            placeholder="Enter skill"
                            value={value}
                            onChange={e => setter(e.target.value)}
                            onKeyDown={e => {
                                // Allow adding skill using Enter key
                                if (e.key === "Enter") {
                                    e.preventDefault();

                                    addSkill(
                                        fieldName,
                                        value,
                                        setter
                                    );
                                }
                            }}
                        />

                        <button
                            type="button"
                            className="add-button"
                            onClick={() =>
                                addSkill(fieldName, value, setter)
                            }
                        >
                            Add
                        </button>
                    </div>
                )}
            </section>
        );
    }

    return (
        <div className="my-profile-container">

            {/* Profile heading */}

            <div className="profile-heading">
                <h1>My Profile</h1>

                {!editing && (
                    <button
                        type="button"
                        className="edit-profile-button"
                        onClick={editProfile}
                    >
                        Edit Profile
                    </button>
                )}
            </div>

            <form onSubmit={handleSave} noValidate>

                {/* Personal information */}

                <section className="profile-section">
                    <h2>Personal Information</h2>

                    <div className="profile-fields">
                        {field("firstName", "First Name *")}

                        {field("lastName", "Last Name *")}

                        {field("email", "Email Address", "email")}

                        {field("location", "Location")}
                    </div>
                </section>

                {/* Professional information */}

                <section className="profile-section">
                    <h2>Professional Information</h2>

                    {field(
                        "designation",
                        "Profession or Occupation"
                    )}

                    <label htmlFor="bio">Short Bio</label>

                    <textarea
                        id="bio"
                        name="bio"
                        rows="3"
                        value={profile.bio}
                        onChange={handleChange}
                        readOnly={!editing}
                    />

                    {field("linkedIn", "LinkedIn URL", "url")}
                </section>

                {/* Teaching skills */}

                {skillSection(
                    "teach",
                    "Skills I Can Teach",
                    teachSkill,
                    setTeachSkill
                )}

                {/* Learning skills */}

                {skillSection(
                    "learn",
                    "Skills I Want to Learn",
                    learnSkill,
                    setLearnSkill
                )}

                {/* Availability */}

                <section className="profile-section">
                    <h2>Availability</h2>

                    {field("timeZone", "Time Zone")}

                    {profile.availability.map((slot, index) => (
                        <div
                            className="availability-row"
                            key={index}
                        >
                            {/* Select day */}

                            <div>
                                <label htmlFor={"day-" + index}>
                                    Day
                                </label>

                                <select
                                    id={"day-" + index}
                                    value={slot.day}
                                    disabled={!editing}
                                    onChange={e =>
                                        updateAvailability(
                                            index,
                                            "day",
                                            e.target.value
                                        )
                                    }
                                >
                                    {[
                                        "Monday",
                                        "Tuesday",
                                        "Wednesday",
                                        "Thursday",
                                        "Friday",
                                        "Saturday",
                                        "Sunday"
                                    ].map(day => (
                                        <option key={day}>
                                            {day}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            {/* Start time */}

                            <div>
                                <label htmlFor={"start-" + index}>
                                    Start Time
                                </label>

                                <input
                                    id={"start-" + index}
                                    type="time"
                                    value={slot.startTime}
                                    readOnly={!editing}
                                    onChange={e =>
                                        updateAvailability(
                                            index,
                                            "startTime",
                                            e.target.value
                                        )
                                    }
                                />
                            </div>

                            {/* End time */}

                            <div>
                                <label htmlFor={"end-" + index}>
                                    End Time
                                </label>

                                <input
                                    id={"end-" + index}
                                    type="time"
                                    value={slot.endTime}
                                    readOnly={!editing}
                                    onChange={e =>
                                        updateAvailability(
                                            index,
                                            "endTime",
                                            e.target.value
                                        )
                                    }
                                />
                            </div>

                            {/* Delete availability */}

                            {editing && (
                                <button
                                    type="button"
                                    className="delete-availability"
                                    aria-label="Remove availability"
                                    onClick={() =>
                                        removeAvailability(index)
                                    }
                                >
                                    &times;
                                </button>
                            )}
                        </div>
                    ))}

                    {profile.availability.length === 0 && (
                        <p>No availability added.</p>
                    )}

                    {editing && (
                        <button
                            type="button"
                            className="add-button"
                            onClick={addAvailability}
                        >
                            + Add Availability
                        </button>
                    )}
                </section>

                {/* Display messages */}

                {error && (
                    <p className="profile-error" role="alert">
                        {error}
                    </p>
                )}

                {success && (
                    <p className="profile-success" role="status">
                        {success}
                    </p>
                )}

                {/* Save or discard profile changes */}

                {editing && (
                    <div className="profile-actions">
                        <button
                            type="submit"
                            className="save-profile-button"
                        >
                            Save Profile
                        </button>

                        <button
                            type="button"
                            className="cancel-profile-button"
                            onClick={cancelEdit}
                        >
                            Cancel
                        </button>
                    </div>
                )}
            </form>
        </div>
    );
}

export default MyProfile;