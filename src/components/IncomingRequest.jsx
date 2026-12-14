// Shows incoming requests and allows providers to accept or reject them.

import { useState } from "react";
import { getUsers } from "../utils/userStorage";
import currentUser from "../currentUser";

import {
    getRequests,
    updateRequestStatus
} from "../utils/exchangeRequest";

import ProviderProfile from "./ProviderProfile";

import "./IncomingRequest.css";

function IncomingRequest() {
    // Get registered users
    const providers = getUsers();

    // Store exchange requests
    const [requests, setRequests] = useState(getRequests());

    // Store selected provider
    const [selectedProvider, setSelectedProvider] = useState(null);

    // Store confirmation message
    const [message, setMessage] = useState("");

    // Get requests received by current user
    const incomingRequests = requests.filter(
        request => request.receiverId === currentUser.id
    );

    // Get pending requests
    const pendingRequests = incomingRequests.filter(
        request => request.status === "Pending"
    );

    // Get processed requests
    const processedRequests = incomingRequests.filter(
        request => request.status !== "Pending"
    );

    // Accept or reject incoming request
    function handleRequest(requestId, status) {
        const updated = updateRequestStatus(
            requestId,
            currentUser.id,
            status
        );

        if (updated) {
            setRequests(getRequests());

            setMessage(
                "Request " + status.toLowerCase() + " successfully."
            );
        } else {
            setRequests(getRequests());

            setMessage("Unable to update request.");
        }
    }

    // Display individual request card
    function displayRequest(request) {
        // Find sender information
        const sender = providers.find(
            provider => provider.id === request.senderId
        );

        return (
            <div className="request-card" key={request.id}>

                {/* Sender avatar */}

                {sender && sender.profilePicture ? (
                    <img
                        className="sender-picture"
                        src={sender.profilePicture}
                        alt={sender.name}
                    />
                ) : (
                    <div className="provider-avatar">
                        {sender ? sender.name.charAt(0) : "?"}
                    </div>
                )}

                {/* Sender name */}

                <h3>
                    {sender ? sender.name : "Unknown member"}
                </h3>

                <p>
                    <strong>Offering to Teach: </strong>
                    {request.skillToTeach || "None"}
                </p>

                <p>
                    <strong>Wants to Learn: </strong>
                    {request.skillToLearn}
                </p>

                {/* Optional message */}

                {request.message && (
                    <p>
                        <strong>Message: </strong>
                        {request.message}
                    </p>
                )}

                <p>
                    <strong>Date: </strong>

                    {new Date(
                        request.createdDate
                    ).toLocaleDateString()}
                </p>

                {/* Request status */}

                <p>
                    <strong>Status: </strong>

                    <span className={request.status.toLowerCase()}>
                        {request.status}
                    </span>
                </p>

                {/* View sender profile */}

                {sender && (
                    <button
                        className="profile-button"
                        onClick={() => setSelectedProvider(sender)}
                    >
                        View Profile
                    </button>
                )}

                {/* Accept or reject pending requests */}

                {request.status === "Pending" && (
                    <div className="request-actions">
                        <button
                            className="accept-button"
                            onClick={() =>
                                handleRequest(request.id, "Accepted")
                            }
                        >
                            Accept
                        </button>

                        <button
                            className="reject-button"
                            onClick={() =>
                                handleRequest(request.id, "Rejected")
                            }
                        >
                            Reject
                        </button>
                    </div>
                )}

                {/* Completed exchange information */}

                {request.status === "Completed" && (
                    <p className="completed">
                        Exchange completed successfully.

                        {" "}

                        {request.completedDate &&
                            new Date(
                                request.completedDate
                            ).toLocaleDateString()}
                    </p>
                )}

                {/* Retain previously cancelled exchange history */}

                {request.status === "Cancelled" && (
                    <>
                        <p className="cancelled">
                            Exchange cancelled.

                            {" "}

                            {request.cancelledDate &&
                                new Date(
                                    request.cancelledDate
                                ).toLocaleDateString()}
                        </p>

                        <p>
                            Cancelled by: {
                                request.cancelledBy === currentUser.id
                                    ? "You"
                                    : providers.find(
                                        u => u.id === request.cancelledBy
                                    )?.name || "Other participant"
                            }
                        </p>
                    </>
                )}
            </div>
        );
    }

    return (
        <div className="incoming-container">
            <h1>Incoming Requests</h1>

            {/* Confirmation message */}

            {message && (
                <p role="status">{message}</p>
            )}

            {incomingRequests.length === 0 && (
                <p>You have no incoming requests.</p>
            )}

            {/* Pending Requests */}

            <h2>
                Pending Requests ({pendingRequests.length})
            </h2>

            {pendingRequests.length === 0 && (
                <p>No pending requests.</p>
            )}

            <div className="request-grid">
                {pendingRequests.map(displayRequest)}
            </div>

            {/* Processed Requests */}

            <h2>
                Processed Requests ({processedRequests.length})
            </h2>

            {processedRequests.length === 0 && (
                <p>No processed requests.</p>
            )}

            <div className="request-grid">
                {processedRequests.map(displayRequest)}
            </div>

            {/* Display selected profile */}

            {selectedProvider !== null && (
                <ProviderProfile
                    provider={selectedProvider}
                    onClose={() => setSelectedProvider(null)}
                />
            )}
        </div>
    );
}

export default IncomingRequest;