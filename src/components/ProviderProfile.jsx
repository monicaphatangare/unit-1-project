import { useState } from "react";
import currentUser from "../currentUser";
import ExchangeRequest from "./ExchangeRequest";
import "./ProviderSearch.css";
import "./ExchangeRequest.css";

function ProviderProfile({ provider, onClose }) {

    // Store exchange form visibility
    const [showExchange, setShowExchange] = useState(false);

    // Get provider availability
    let availability = [];

    // Check whether availability exists
    if (Array.isArray(provider.availability)) {

        availability = provider.availability;
    }

    // Check whether provider is the logged-in user
    const isCurrentUser = currentUser.id === provider.id;

    // Open exchange request form
    function openExchange() {

        setShowExchange(true);
    }

    // Close exchange request form
    function closeExchange() {

        setShowExchange(false);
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

                    // Display exchange request form

                    <ExchangeRequest
                        provider={provider}
                        onClose={closeExchange}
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

                        {/* Display availability */}

                        {availability.map((slot, index) => (

                            <div
                                className="availability-slot"
                                key={index}
                            >

                                <strong>{slot.day}: </strong>

                                {slot.startTime} - {slot.endTime}

                            </div>

                        ))}

                        {/* No availability message */}

                        {availability.length === 0 && (

                            <p>Availability not provided.</p>

                        )}

                        {/* Send Exchange Request Button */}

                        <button
                            type="button"
                            className="exchange-button"
                            onClick={openExchange}
                            disabled={isCurrentUser || !provider.teach?.trim()}
                        >
                            Send Exchange Request
                        </button>

                        {/* Prevent self-request */}

                        {isCurrentUser && (

                            <p className="exchange-error">
                                You cannot send a request to yourself.
                            </p>

                        )}

                        {/* Close Profile Button */}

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