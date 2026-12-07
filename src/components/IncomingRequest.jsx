import { useState } from "react";
import providers from "../providers";
import currentUser from "../currentUser";
import {
    getRequests,
    updateRequestStatus
} from "../utils/exchangeRequest";
import ProviderProfile from "./ProviderProfile";
import ScheduleSession from "./ScheduleSession";
import "./IncomingRequest.css";

function IncomingRequest() {

    // Store requests
    const [requests, setRequests] = useState(getRequests());

    // Store selected provider
    const [selectedProvider, setSelectedProvider] = useState(null);

    // Store confirmation message
    const [message, setMessage] = useState("");

    // Get incoming requests
    const incomingRequests = requests.filter(
        (request) => request.receiverId === currentUser.id
    );

    // Get pending requests
    const pendingRequests = incomingRequests.filter(
        (request) => request.status === "Pending"
    );

    // Get accepted and rejected requests
    const processedRequests = incomingRequests.filter(
        (request) => request.status !== "Pending"
    );

    // Accept or reject request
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

    // Display request card
    function displayRequest(request) {

        const sender = providers.find(
            (provider) => provider.id === request.senderId
        );

        return (
            <div className="request-card" key={request.id}>

                {/* Sender Information */}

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

                <h2>
                    {sender ? sender.name : "Unknown member"}
                </h2>

                <p>
                    <strong>Offering to Teach: </strong>
                    {request.skillToTeach || "None"}
                </p>

                <p>
                    <strong>Wants to Learn: </strong>
                    {request.skillToLearn}
                </p>

                {request.message && (
                    <p>
                        <strong>Message: </strong>
                        {request.message}
                    </p>
                )}

                <p>
                    <strong>Date: </strong>
                    {new Date(request.createdDate).toLocaleDateString()}
                </p>

                <p>
                    <strong>Status: </strong>

                    <span className={request.status.toLowerCase()}>
                        {request.status}
                    </span>
                </p>

                {/* View Profile */}

                {sender && (
                    <button
                        className="profile-button"
                        onClick={() => setSelectedProvider(sender)}
                    >
                        View Profile
                    </button>
                )}

                {/* Accept and Reject Buttons */}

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

                {/* Schedule Accepted Request */}

                {request.status === "Accepted" && (
                    <ScheduleSession
                        request={request}
                        onUpdate={() => setRequests(getRequests())}
                    />
                )}

            </div>
        );
    }

    return (
        <div className="incoming-container">

            <h1>Incoming Requests</h1>

            {message && (
                <p role="status">{message}</p>
            )}

            {incomingRequests.length === 0 && (
                <p>You have no incoming requests.</p>
            )}

            <h2>Pending Requests ({pendingRequests.length})</h2>

            {pendingRequests.length === 0 && (
                <p>No pending requests.</p>
            )}

            <div className="request-grid">

                {pendingRequests.map(displayRequest)}

            </div>

            <h2>Processed Requests ({processedRequests.length})</h2>

            {processedRequests.length === 0 && (
                <p>No processed requests.</p>
            )}

            <div className="request-grid">

                {processedRequests.map(displayRequest)}

            </div>

            {/* Sender Profile */}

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