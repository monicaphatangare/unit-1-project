import { useState } from "react";
import currentUser from "../currentUser";
import ExchangeRequest from "./ExchangeRequest";
import "./ExchangeRequest.css";

function ProviderProfile({ provider, onClose }) {

    // Store exchange form visibility
    const [showExchange, setShowExchange] = useState(false);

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
                aria-label={
                    showExchange
                        ? "Send Exchange Request"
                        : "Partner Profile"
                }
            >

                {showExchange ? (

                    <ExchangeRequest
                        provider={provider}
                        onClose={closeExchange}
                    />

                ) : (

                    <>

                        <h2>Partner Profile</h2>

                        {/* Provider Avatar */}

                        <div className="provider-avatar">
                            {provider.name.charAt(0)}
                        </div>

                        {/* Provider Name */}

                        <h2>{provider.name}</h2>

                        <p className="designation">
                            {provider.designation}
                        </p>

                        {/* Location */}

                        <p>
                            <strong>Location: </strong>
                            {provider.location}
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

                            <a
                                href={provider.linkedIn}
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                View LinkedIn Profile
                            </a>

                        </p>

                        <hr />

                        {/* Teaching Skills */}

                        <p>
                            <strong>Skills to Teach: </strong>
                            {provider.teach}
                        </p>

                        {/* Learning Skills */}

                        <p>
                            <strong>Skills to Learn: </strong>
                            {provider.learn}
                        </p>

                        <hr />

                        {/* Provider Availability */}

                        <h3>Availability</h3>

                        <p>
                            <strong>Time Zone: </strong>
                            {provider.timeZone}
                        </p>

                        {provider.availability.map((slot, index) => (

                            <div
                                className="availability-slot"
                                key={index}
                            >

                                <strong>{slot.day}: </strong>

                                {slot.startTime} - {slot.endTime}

                            </div>

                        ))}

                        {provider.availability.length === 0 && (
                            <p>Availability not provided.</p>
                        )}

                        {/* Exchange Request Button */}

                        <button
                            className="exchange-button"
                            onClick={openExchange}
                            disabled={currentUser.id === provider.id}
                        >
                            Send Exchange Request
                        </button>

                        {/* Self Request Message */}

                        {currentUser.id === provider.id && (
                            <p className="exchange-error">
                                You cannot send a request to yourself.
                            </p>
                        )}

                        {/* Close Profile Button */}

                        <button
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