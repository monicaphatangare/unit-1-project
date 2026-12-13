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

    // Store teaching skill and message
    const [skillToTeach, setSkillToTeach] = useState("None");
    const [message, setMessage] = useState("");

    // Store messages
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
        .filter(skill => skill !== "");

    // Get only searched learning skill
    const skillToLearn = learningSkills.find(
        skill => skill.toLowerCase() ===
            (searchedSkill || "").toLowerCase()
    ) || "";


    // Send exchange request
    function sendRequest(event) {

        event.preventDefault();

        // Prevent resubmission
        if (success !== "") {
            return;
        }

        setError("");

        // Prevent self-request
        if (currentUser.id === provider.id) {

            setError("You cannot send a request to yourself.");
            return;
        }

        // Validate learning skill
        if (skillToLearn === "") {

            setError("Please search for a valid learning skill.");
            return;
        }

        // Validate optional teaching skill
        if (skillToTeach !== "None" &&
            !teachingSkills.includes(skillToTeach)) {

            setError("Please select a valid teaching skill.");
            return;
        }

        try {

            // Check existing active exchange
            if (isDuplicateRequest(
                currentUser.id,
                provider.id,
                skillToLearn
            )) {

                setError(
                    "You already have a pending or accepted " +
                    "request with this provider for " +
                    skillToLearn + "."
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

            // Save exchange request
            saveRequest(request);

            // Display success message
            setSuccess("Exchange request sent successfully!");

            // Notify provider profile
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

                {/* Learning Skill - Read Only */}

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


                {/* Optional Teaching Skill */}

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

                    <option value="None">
                        None
                    </option>

                    {teachingSkills.map(skill => (

                        <option key={skill} value={skill}>
                            {skill}
                        </option>

                    ))}

                </select>


                {/* Optional Message */}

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


                {/* Error Message */}

                {error !== "" && (

                    <p className="exchange-error" role="alert">
                        {error}
                    </p>

                )}


                {/* Success Message */}

                {success !== "" && (

                    <div className="exchange-success" role="status">

                        <p>{success}</p>

                        <p>Status: Pending</p>

                    </div>

                )}


                {/* Send Request Button */}

                {success === "" && (

                    <button
                        type="submit"
                        className="send-button"
                        disabled={skillToLearn === ""}
                    >
                        Send Request
                    </button>

                )}


                {/* Back to Profile */}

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