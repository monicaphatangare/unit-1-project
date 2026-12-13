import { useState } from "react";
import currentUser from "../currentUser";
import ExchangeRequest from "./ExchangeRequest";
import { getRequests } from "../utils/exchangeRequest";
import "./ProviderSearch.css";
import "./ExchangeRequest.css";

function ProviderProfile({ provider, searchedSkill, onClose }) {

    // Control exchange request form
    const [showExchange, setShowExchange] = useState(false);

    // Track successful request
    const [requestSent, setRequestSent] = useState(false);

    // Get provider availability
    let availability = [];

    if (Array.isArray(provider.availability)) {
        availability = provider.availability;
    }

    // Prevent self-request
    const isCurrentUser = currentUser.id === provider.id;

    // Get existing exchange requests
    const requests = getRequests();

    // Find existing active request for same provider and skill
    const existingRequest = requests.find(request =>

        request.senderId === currentUser.id &&

        request.receiverId === provider.id &&

        request.skillToLearn.toLowerCase() ===
            (searchedSkill || "").toLowerCase() &&

        (request.status === "Pending" ||
         request.status === "Accepted")
    );


    // Open exchange request form
    function openExchange() {

        setShowExchange(true);
    }


    // Return to profile
    function closeExchange() {

        setShowExchange(false);
    }


    // Called after successfully sending request
    function handleRequestSent() {

        setRequestSent(true);
    }


    return (
        <div className="modal-overlay">

            <div
                className="profile-modal"
                role="dialog"
                aria-modal="true"
                aria-label="Partner Profile"
            >

                {showExchange ? (

                    <ExchangeRequest
                        provider={provider}
                        searchedSkill={searchedSkill}
                        onClose={closeExchange}
                        onRequestSent={handleRequestSent}
                    />

                ) : (

                    <>

                        <h2>Partner Profile</h2>

                        {/* Provider Avatar */}

                        <div className="provider-avatar">
                            {(provider.name || "User").charAt(0)}
                        </div>


                        {/* Provider Name */}

                        <h2>{provider.name}</h2>


                        {/* Profession */}

                        <p className="designation">
                            {provider.designation || "Not provided"}
                        </p>


                        {/* Location */}

                        <p>
                            <strong>Location: </strong>
                            {provider.location || "Not provided"}
                        </p>


                        {/* Bio */}

                        <p>
                            <strong>Bio: </strong>
                            {provider.bio || "Not provided"}
                        </p>


                        {/* Email */}

                        <p>
                            <strong>Email: </strong>

                            <a href={"mailto:" + provider.email}>
                                {provider.email}
                            </a>
                        </p>


                        {/* LinkedIn */}

                        <p>
                            <strong>LinkedIn: </strong>

                            {provider.linkedIn ? (

                                <a
                                    href={provider.linkedIn}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    View LinkedIn Profile
                                </a>

                            ) : (

                                "Not provided"

                            )}
                        </p>

                        <hr />


                        {/* Teaching Skills */}

                        <p>
                            <strong>Skills to Teach: </strong>
                            {provider.teach || "Not provided"}
                        </p>


                        {/* Learning Skills */}

                        <p>
                            <strong>Skills to Learn: </strong>
                            {provider.learn || "Not provided"}
                        </p>

                        <hr />


                        {/* Availability */}

                        <h3>Availability</h3>

                        <p>
                            <strong>Time Zone: </strong>
                            {provider.timeZone || "Not provided"}
                        </p>


                        {/* Available Days and Times */}

                        {availability.map((slot, index) => (

                            <div
                                className="availability-slot"
                                key={index}
                            >

                                <strong>{slot.day}: </strong>

                                {slot.startTime} - {slot.endTime}

                            </div>

                        ))}


                        {/* No Availability */}

                        {availability.length === 0 && (

                            <p>Availability not provided.</p>

                        )}


                        {/* Searched Skill */}

                        {searchedSkill && (

                            <p>
                                <strong>Skill to Learn: </strong>
                                {searchedSkill}
                            </p>

                        )}


                        {/* Send Exchange Request Button */}

                        {searchedSkill &&
                            !isCurrentUser &&
                            !requestSent &&
                            !existingRequest && (

                            <button
                                type="button"
                                className="exchange-button"
                                onClick={openExchange}
                            >
                                Send Exchange Request
                            </button>

                        )}


                        {/* Pending Request Message */}

                        {existingRequest &&
                            existingRequest.status === "Pending" &&
                            !requestSent && (

                            <p className="pending">

                                Request already sent for {searchedSkill}.
                                Waiting for provider's response.

                            </p>

                        )}


                        {/* Accepted Request Message */}

                        {existingRequest &&
                            existingRequest.status === "Accepted" && (

                            <p className="accepted">

                                Request already accepted for {searchedSkill}.
                                Please check Sent Requests to schedule
                                a session.

                            </p>

                        )}


                        {/* Success Message */}

                        {requestSent && (

                            <p className="accepted">
                                Exchange request sent successfully!
                            </p>

                        )}


                        {/* Prevent Self Request */}

                        {isCurrentUser && (

                            <p className="exchange-error">
                                You cannot send a request to yourself.
                            </p>

                        )}


                        {/* Close Profile */}

                        <button
                            type="button"
                            className="close-button"
                            onClick={onClose}
                        >
                            Close Profile
                        </button>

                    </>

                )}

            </div>

        </div>
    );
}

export default ProviderProfile;