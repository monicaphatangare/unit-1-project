// Validates and saves a new skill exchange request.

import { useState } from "react";
import currentUser from "../currentUser";

import {
    isDuplicateRequest,
    saveRequest
} from "../utils/exchangeRequest";

import "./ExchangeRequest.css";

function ExchangeRequest({
    provider,
    searchedSkill,
    onClose,
    onRequestSent
}) {
    // Store optional teaching skill and message
    const [skillToTeach, setSkillToTeach] = useState("None");
    const [message, setMessage] = useState("");

    // Store error and success messages
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    // Get current user's teaching skills
    const teachingSkills = (currentUser.teach || "")
        .split(",")
        .map(skill => skill.trim())
        .filter(skill => skill !== "");

    // Get provider's teaching skills
    const learningSkills = (provider.teach || "")
        .split(",")
        .map(skill => skill.trim())
        .filter(Boolean);

    // Get the searched skill from provider's teaching skills
    const skillToLearn = learningSkills.find(
        skill => skill.toLowerCase() ===
            (searchedSkill || "").toLowerCase()
    ) || "";

    // Send exchange request
    function sendRequest(event) {
        event.preventDefault();
        setError("");

        // Prevent sending again after successful submission
        if (success !== "") {
            return;
        }

        // Prevent self-request
        if (currentUser.id === provider.id) {
            setError("You cannot send a request to yourself.");
            return;
        }

        // Learning skill is mandatory
        if (skillToLearn === "") {
            setError("Please select a skill to learn.");
            return;
        }

        // Validate learning skill
        if (!learningSkills.includes(skillToLearn)) {
            setError("Please select a valid learning skill.");
            return;
        }

        // Validate optional teaching skill
        if (skillToTeach !== "None" &&
            !teachingSkills.includes(skillToTeach)) {

            setError("Please select a valid teaching skill.");
            return;
        }

        try {
            // Prevent duplicate Pending or Accepted requests
            if (isDuplicateRequest(
                currentUser.id,
                provider.id,
                skillToLearn
            )) {
                setError(
                    "A pending or accepted request already exists for this skill."
                );
                return;
            }

            // Create exchange request
            const request = {
                id: Date.now(),
                senderId: currentUser.id,
                receiverId: provider.id,
                skillToTeach: skillToTeach,
                skillToLearn: skillToLearn,
                message: message.trim(),
                status: "Pending",
                createdDate: new Date().toISOString()
            };

            // Save request in LocalStorage
            saveRequest(request);

            setSuccess("Exchange request sent successfully!");

            // Notify parent component
            if (onRequestSent) {
                onRequestSent();
            }
        } catch {
            setError("Unable to save request. Please try again.");
        }
    }

    return (
        <div className="exchange-container">
            <h2>Send Exchange Request</h2>

            <p>
                <strong>To: </strong>
                {provider.name}
            </p>

            <form onSubmit={sendRequest}>

                {/* Learning skill is read-only */}

                <label htmlFor="skillToLearn">
                    Skill you want to learn *
                </label>

                <input
                    id="skillToLearn"
                    type="text"
                    value={skillToLearn}
                    className="readonly-skill"
                    readOnly
                />

                {/* Optional teaching skill */}

                <label htmlFor="skillToTeach">
                    Skill you can teach in return (Optional)
                </label>

                <select
                    id="skillToTeach"
                    value={skillToTeach}
                    onChange={event =>
                        setSkillToTeach(event.target.value)
                    }
                    disabled={success !== ""}
                >
                    <option value="None">None</option>

                    {teachingSkills.map(skill => (
                        <option key={skill} value={skill}>
                            {skill}
                        </option>
                    ))}
                </select>

                {/* Optional message */}

                <label htmlFor="message">
                    Introductory Message (Optional)
                </label>

                <textarea
                    id="message"
                    rows="4"
                    placeholder="Introduce yourself..."
                    value={message}
                    onChange={event =>
                        setMessage(event.target.value)
                    }
                    disabled={success !== ""}
                />

                {/* Error message */}

                {error !== "" && (
                    <p className="exchange-error" role="alert">
                        {error}
                    </p>
                )}

                {/* Success message */}

                {success !== "" && (
                    <div className="exchange-success" role="status">
                        <p>{success}</p>
                        <p>Status: Pending</p>
                    </div>
                )}

                {/* Hide Send button after successful submission */}

                {success === "" && (
                    <button
                        type="submit"
                        className="send-button"
                        disabled={!skillToLearn}
                    >
                        Send Request
                    </button>
                )}

                {/* Return to provider profile */}

                <button
                    type="button"
                    className="cancel-button"
                    onClick={onClose}
                >
                    Back to Profile
                </button>
            </form>
        </div>
    );
}

export default ExchangeRequest;