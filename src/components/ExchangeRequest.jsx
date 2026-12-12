import { useState } from "react";
import currentUser from "../currentUser";
import {
    isDuplicateRequest,
    saveRequest
} from "../utils/exchangeRequest";
import "./ExchangeRequest.css";

function ExchangeRequest({ provider, onClose }) {

    // Store selected skills and message
    const [skillToLearn, setSkillToLearn] = useState("");
    const [skillToTeach, setSkillToTeach] = useState("None");
    const [message, setMessage] = useState("");

    // Store error and success messages
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    // Get current user's teaching skills
    const teachingSkills = currentUser.teach.split(", ");

    // Get provider's teaching skills
    const learningSkills = provider.teach.split(", ");

    // Send exchange request
    function sendRequest(event) {

        event.preventDefault();

        setError("");
        setSuccess("");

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

            // Prevent duplicate active requests
            if (isDuplicateRequest(
                currentUser.id,
                provider.id,
                skillToTeach,
                skillToLearn
            )) {
                setError("A pending or accepted request already exists.");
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

            // Display success message
            setSuccess("Exchange request sent successfully!");

        } catch (error) {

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

                {/* Skill to Learn - Mandatory */}

                <label htmlFor="skillToLearn">
                    Skill you want to learn *
                </label>

                <select
                    id="skillToLearn"
                    value={skillToLearn}
                    onChange={(event) =>
                        setSkillToLearn(event.target.value)
                    }
                    disabled={success !== ""}
                    aria-required="true"
                >

                    <option value="">
                        Select skill to learn
                    </option>

                    {learningSkills.map((skill) => (

                        <option key={skill} value={skill}>
                            {skill}
                        </option>

                    ))}

                </select>

                {/* Skill to Teach - Optional */}

                <label htmlFor="skillToTeach">
                    Skill you can teach in return (Optional)
                </label>

                <select
                    id="skillToTeach"
                    value={skillToTeach}
                    onChange={(event) =>
                        setSkillToTeach(event.target.value)
                    }
                    disabled={success !== ""}
                >

                    <option value="None">
                        None
                    </option>

                    {teachingSkills.map((skill) => (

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
                    onChange={(event) =>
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
                    >
                        Send Request
                    </button>
                )}

                {/* Back Button */}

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