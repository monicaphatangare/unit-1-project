// Displays a partner profile and starts an exchange request.

import { useState } from "react";
import currentUser from "../currentUser";
import ExchangeRequest from "./ExchangeRequest";
import { getActiveRequest } from "../utils/exchangeRequest";

import "./ProviderSearch.css";
import "./ExchangeRequest.css";

function ProviderProfile({ provider, searchedSkill, onClose }) {
    // Control exchange request form visibility
    const [showExchange, setShowExchange] = useState(false);

    // Track successful request submission
    const [requestSent, setRequestSent] = useState(false);

    // Get provider availability
    const availability = Array.isArray(provider.availability)
        ? provider.availability
        : [];

    // Check whether provider is current user
    const isCurrentUser = currentUser.id === provider.id;

    // Check for an existing Pending or Accepted request
    const existingRequest = searchedSkill
        ? getActiveRequest(
            currentUser.id,
            provider.id,
            searchedSkill
        )
        : undefined;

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
                        onClose={() => setShowExchange(false)}
                        onRequestSent={() => setRequestSent(true)}
                    />
                ) : (
                    <>
                        <h2>Partner Profile</h2>

                        {/* Provider avatar */}

                        {provider.profilePicture ? (
                            <img
                                className="sender-picture"
                                src={provider.profilePicture}
                                alt={provider.name}
                            />
                        ) : (
                            <div className="provider-avatar">
                                {(provider.name || "User").charAt(0)}
                            </div>
                        )}

                        <h3>{provider.name}</h3>

                        <p className="designation">
                            {provider.designation || "Not provided"}
                        </p>

                        {/* Personal information */}

                        <p>
                            <strong>Location: </strong>
                            {provider.location || "Not provided"}
                        </p>

                        <p>
                            <strong>Bio: </strong>
                            {provider.bio || "Not provided"}
                        </p>

                        <p>
                            <strong>Email: </strong>

                            <a href={"mailto:" + provider.email}>
                                {provider.email}
                            </a>
                        </p>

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

                        {/* Teaching and learning skills */}

                        <p>
                            <strong>Skills to Teach: </strong>
                            {provider.teach || "Not provided"}
                        </p>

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

                        {availability.map((slot, index) => (
                            <div
                                className="availability-slot"
                                key={index}
                            >
                                <strong>{slot.day}: </strong>
                                {slot.startTime} - {slot.endTime}
                            </div>
                        ))}

                        {availability.length === 0 && (
                            <p>Availability not provided.</p>
                        )}

                        {/* Display searched learning skill */}

                        {searchedSkill && (
                            <p>
                                <strong>Skill to Learn: </strong>
                                {searchedSkill}
                            </p>
                        )}

                        {/* Allow new requests only without an active request */}

                        {searchedSkill &&
                            !isCurrentUser &&
                            !existingRequest && (
                                <button
                                    type="button"
                                    className="exchange-button"
                                    onClick={() => setShowExchange(true)}
                                >
                                    Send Exchange Request
                                </button>
                        )}

                        {/* Existing Pending request */}

                        {existingRequest?.status === "Pending" && (
                            <p className={
                                requestSent ? "accepted" : "pending"
                            }>
                                {requestSent
                                    ? "Exchange request sent successfully!"
                                    : "Request already sent for " +
                                      searchedSkill +
                                      ". Waiting for provider's response."
                                }
                            </p>
                        )}

                        {/* Existing Accepted request */}

                        {existingRequest?.status === "Accepted" && (
                            <p className="accepted">
                                Request already accepted for {searchedSkill}.
                                Check Sent Requests to schedule a session.
                            </p>
                        )}

                        {/* Prevent self-request */}

                        {isCurrentUser && (
                            <p className="exchange-error">
                                You cannot send a request to yourself.
                            </p>
                        )}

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