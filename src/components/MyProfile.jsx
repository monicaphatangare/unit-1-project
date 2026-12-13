import { useState } from "react";
import currentUser from "../currentUser";
import { updateUserProfile } from "../utils/userStorage";
import { validateSkill } from "../utils/searchValidation";
import "./MyProfile.css";

function MyProfile({ onProfileUpdate }) {

    // Get profile information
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
            timeZone: currentUser.timeZone || "",
            availability: currentUser.availability || []
        };
    }

    // Store profile information
    const [profile, setProfile] = useState(getProfile);

    // Store editing status
    const [editing, setEditing] = useState(false);

    // Store new teaching and learning skills
    const [teachSkill, setTeachSkill] = useState("");
    const [learnSkill, setLearnSkill] = useState("");

    // Store messages
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    // Convert comma-separated skills into arrays
    const teachSkills = profile.teach.split(",")
        .map(skill => skill.trim())
        .filter(skill => skill !== "");

    const learnSkills = profile.learn.split(",")
        .map(skill => skill.trim())
        .filter(skill => skill !== "");

    // Update profile input fields
    function handleChange(event) {

        const name = event.target.name;
        const value = event.target.value;

        setProfile({
            ...profile,
            [name]: value
        });

        setError("");
    }

    // Enable profile editing
    function editProfile() {

        setProfile(getProfile());
        setEditing(true);
        setError("");
        setSuccess("");
    }

    // Cancel profile changes
    function cancelEdit() {

        setProfile(getProfile());

        setTeachSkill("");
        setLearnSkill("");

        setEditing(false);
        setError("");
        setSuccess("");
    }

    // Add teaching skill
    function addTeachSkill() {

        setError("");

        const validationError = validateSkill(teachSkill);

        if (validationError) {

            setError(validationError);

        } else {

            // Check duplicate skill
            const exists = teachSkills.some(
                skill => skill.toLowerCase() ===
                    teachSkill.toLowerCase()
            );

            if (exists) {

                setError("Teaching skill already exists.");

            } else {

                const skills = [...teachSkills, teachSkill];

                setProfile({
                    ...profile,
                    teach: skills.join(", ")
                });

                setTeachSkill("");
            }
        }
    }

    // Add learning skill
    function addLearnSkill() {

        setError("");

        const validationError = validateSkill(learnSkill);

        if (validationError) {

            setError(validationError);

        } else {

            // Check duplicate skill
            const exists = learnSkills.some(
                skill => skill.toLowerCase() ===
                    learnSkill.toLowerCase()
            );

            if (exists) {

                setError("Learning skill already exists.");

            } else {

                const skills = [...learnSkills, learnSkill];

                setProfile({
                    ...profile,
                    learn: skills.join(", ")
                });

                setLearnSkill("");
            }
        }
    }

    // Delete teaching skill
    function removeTeachSkill(skill) {

        const skills = teachSkills.filter(
            item => item !== skill
        );

        setProfile({
            ...profile,
            teach: skills.join(", ")
        });

        setError("");
    }

    // Delete learning skill
    function removeLearnSkill(skill) {

        const skills = learnSkills.filter(
            item => item !== skill
        );

        setProfile({
            ...profile,
            learn: skills.join(", ")
        });

        setError("");
    }

    // Add new availability
    function addAvailability() {

        const newSlot = {
            day: "Monday",
            startTime: "",
            endTime: ""
        };

        setProfile({
            ...profile,
            availability: [...profile.availability, newSlot]
        });
    }

    // Update availability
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

    // Delete availability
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

    // Save profile information
    function handleSave(event) {

        event.preventDefault();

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

        // Validate LinkedIn URL
        if (profile.linkedIn !== "") {

            try {

                const url = new URL(profile.linkedIn);

                if (url.protocol !== "https:" ||
                    (url.hostname !== "linkedin.com" &&
                     !url.hostname.endsWith(".linkedin.com"))) {

                    setError("Please enter a valid LinkedIn URL.");
                    return;
                }

            } catch {

                setError("Please enter a valid LinkedIn URL.");
                return;
            }
        }

        // Check whether time zone is valid
        try {

            new Intl.DateTimeFormat("en-US", {
                timeZone: profile.timeZone
            });

        } catch {

            setError("Please enter a valid time zone.");
            return;
        }

        // Check availability
        const invalidAvailability = profile.availability.some(
            slot =>
                slot.startTime === "" ||
                slot.endTime === "" ||
                slot.endTime <= slot.startTime
        );

        if (invalidAvailability) {

            setError("Availability end time must be after start time.");
            return;
        }

        // Check whether a skill is entered but not added
        if (teachSkill.trim() || learnSkill.trim()) {

            setError("Please add or clear the entered skill before saving.");
            return;
        }

        try {

            // Update profile in LocalStorage
            const saved = updateUserProfile(
                currentUser.id,
                profile
            );

            if (saved) {

                // Refresh current user information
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

    return (
        <div className="my-profile-container">

            {/* Profile Heading */}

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

                {/* Personal Information */}

                <section className="profile-section">

                    <h2>Personal Information</h2>

                    <div className="profile-fields">

                        <div>

                            <label htmlFor="firstName">
                                First Name *
                            </label>

                            <input
                                id="firstName"
                                name="firstName"
                                value={profile.firstName}
                                onChange={handleChange}
                                readOnly={!editing}
                            />

                        </div>

                        <div>

                            <label htmlFor="lastName">
                                Last Name *
                            </label>

                            <input
                                id="lastName"
                                name="lastName"
                                value={profile.lastName}
                                onChange={handleChange}
                                readOnly={!editing}
                            />

                        </div>

                        <div>

                            <label htmlFor="profileEmail">
                                Email Address
                            </label>

                            {/* Email cannot be changed */}

                            <input
                                id="profileEmail"
                                type="email"
                                value={profile.email}
                                readOnly
                            />

                        </div>

                        <div>

                            <label htmlFor="location">
                                Location
                            </label>

                            <input
                                id="location"
                                name="location"
                                value={profile.location}
                                onChange={handleChange}
                                readOnly={!editing}
                            />

                        </div>

                    </div>

                </section>

                {/* Professional Information */}

                <section className="profile-section">

                    <h2>Professional Information</h2>

                    <label htmlFor="designation">
                        Profession or Occupation
                    </label>

                    <input
                        id="designation"
                        name="designation"
                        value={profile.designation}
                        onChange={handleChange}
                        readOnly={!editing}
                    />

                    <label htmlFor="bio">
                        Short Bio
                    </label>

                    <textarea
                        id="bio"
                        name="bio"
                        rows="3"
                        value={profile.bio}
                        onChange={handleChange}
                        readOnly={!editing}
                    />

                    <label htmlFor="linkedIn">
                        LinkedIn URL
                    </label>

                    <input
                        id="linkedIn"
                        name="linkedIn"
                        type="url"
                        value={profile.linkedIn}
                        onChange={handleChange}
                        readOnly={!editing}
                    />

                </section>

                {/* Story 12 - Teaching Skills */}

                <section className="profile-section">

                    <h2>Skills I Can Teach</h2>

                    {/* Display teaching skills */}

                    <div className="skill-list">

                        {teachSkills.map(skill => (

                            <span
                                className="skill-tag"
                                key={skill}
                            >

                                {skill}

                                {/* Delete icon only in edit mode */}

                                {editing && (

                                    <button
                                        type="button"
                                        className="delete-skill"
                                        title="Remove skill"
                                        aria-label={"Remove " + skill}
                                        onClick={() =>
                                            removeTeachSkill(skill)
                                        }
                                    >
                                        &times;
                                    </button>

                                )}

                            </span>

                        ))}

                    </div>

                    {teachSkills.length === 0 && (
                        <p>No teaching skills added.</p>
                    )}

                    {/* Add teaching skill */}

                    {editing && (

                        <div className="skill-input">

                            <input
                                type="text"
                                aria-label="Teaching skill"
                                placeholder="Enter teaching skill"
                                value={teachSkill}
                                onChange={event =>
                                    setTeachSkill(event.target.value)
                                }
                            />

                            <button
                                type="button"
                                className="add-button"
                                onClick={addTeachSkill}
                            >
                                Add
                            </button>

                        </div>

                    )}

                </section>

                {/* Story 13 - Learning Skills */}

                <section className="profile-section">

                    <h2>Skills I Want to Learn</h2>

                    {/* Display learning skills */}

                    <div className="skill-list">

                        {learnSkills.map(skill => (

                            <span
                                className="skill-tag"
                                key={skill}
                            >

                                {skill}

                                {/* Delete icon only in edit mode */}

                                {editing && (

                                    <button
                                        type="button"
                                        className="delete-skill"
                                        title="Remove skill"
                                        aria-label={"Remove " + skill}
                                        onClick={() =>
                                            removeLearnSkill(skill)
                                        }
                                    >
                                        &times;
                                    </button>

                                )}

                            </span>

                        ))}

                    </div>

                    {learnSkills.length === 0 && (
                        <p>No learning skills added.</p>
                    )}

                    {/* Add learning skill */}

                    {editing && (

                        <div className="skill-input">

                            <input
                                type="text"
                                aria-label="Learning skill"
                                placeholder="Enter learning skill"
                                value={learnSkill}
                                onChange={event =>
                                    setLearnSkill(event.target.value)
                                }
                            />

                            <button
                                type="button"
                                className="add-button"
                                onClick={addLearnSkill}
                            >
                                Add
                            </button>

                        </div>

                    )}

                </section>

                {/* Availability */}

                <section className="profile-section">

                    <h2>Availability</h2>

                    <label htmlFor="timeZone">
                        Time Zone
                    </label>

                    <input
                        id="timeZone"
                        name="timeZone"
                        value={profile.timeZone}
                        onChange={handleChange}
                        readOnly={!editing}
                        placeholder="America/Chicago"
                    />

                    {/* Display availability */}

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
                                    onChange={event =>
                                        updateAvailability(
                                            index,
                                            "day",
                                            event.target.value
                                        )
                                    }
                                >

                                    <option>Monday</option>
                                    <option>Tuesday</option>
                                    <option>Wednesday</option>
                                    <option>Thursday</option>
                                    <option>Friday</option>
                                    <option>Saturday</option>
                                    <option>Sunday</option>

                                </select>

                            </div>

                            {/* Start Time */}

                            <div>

                                <label htmlFor={"start-" + index}>
                                    Start Time
                                </label>

                                <input
                                    id={"start-" + index}
                                    type="time"
                                    value={slot.startTime}
                                    readOnly={!editing}
                                    onChange={event =>
                                        updateAvailability(
                                            index,
                                            "startTime",
                                            event.target.value
                                        )
                                    }
                                />

                            </div>

                            {/* End Time */}

                            <div>

                                <label htmlFor={"end-" + index}>
                                    End Time
                                </label>

                                <input
                                    id={"end-" + index}
                                    type="time"
                                    value={slot.endTime}
                                    readOnly={!editing}
                                    onChange={event =>
                                        updateAvailability(
                                            index,
                                            "endTime",
                                            event.target.value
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

                    {/* Add availability button */}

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

                {/* Error Message */}

                {error && (

                    <p className="profile-error" role="alert">
                        {error}
                    </p>

                )}

                {/* Success Message */}

                {success && (

                    <p className="profile-success" role="status">
                        {success}
                    </p>

                )}

                {/* Save and Cancel Buttons */}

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