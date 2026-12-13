import { useState } from "react";
import { getUsers } from "../utils/userStorage";
import currentUser from "../currentUser";
import { getRequests, updateRequestStatus } from "../utils/exchangeRequest";
import ProviderProfile from "./ProviderProfile";
import "./IncomingRequest.css";

function IncomingRequest() {

    const providers = getUsers();

    // Store requests
    const [requests, setRequests] = useState(getRequests());

    // Store selected provider
    const [selectedProvider, setSelectedProvider] = useState(null);

    // Store confirmation message
    const [message, setMessage] = useState("");

    // Filter incoming requests
    const incomingRequests = requests.filter(
        (request) => request.receiverId === currentUser.id
    );

    // Filter pending requests
    const pendingRequests = incomingRequests.filter(
        (request) => request.status === "Pending"
    );

    // Filter processed requests
    const processedRequests = incomingRequests.filter(
        (request) =>
            request.status === "Accepted" ||
            request.status === "Rejected"
    );

    // Completed requests
    const completedRequests = incomingRequests.filter(
        (request) => request.status === "Completed"
    );

    // Accept or reject request
    function handleRequest(requestId, status) {

        const updated = updateRequestStatus(
            requestId,
            currentUser.id,
            status
        );

        setRequests(getRequests());

        if (updated) {

            setMessage(
                "Request " + status.toLowerCase() + " successfully."
            );

        } else {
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

                {/* Sender Avatar */}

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

                {/* Sender Name */}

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

                {/* Completed exchange */}

                {request.status === "Completed" && (

                    <p className="completed">
                        Skill exchange completed by learner.
                    </p>

                )}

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

            </div>
        );
    }

    return (
        <div className="incoming-container">

            <h1>Incoming Requests</h1>

            {message && <p role="status">{message}</p>}

            {incomingRequests.length === 0 && (
                <p>You have no incoming requests.</p>
            )}

            {/* Pending Requests */}

            <h2>Pending Requests ({pendingRequests.length})</h2>

            {pendingRequests.length === 0 && (
                <p>No pending requests.</p>
            )}

            <div className="request-grid">
                {pendingRequests.map(displayRequest)}
            </div>

            {/* Processed Requests */}

            <h2>Processed Requests ({processedRequests.length})</h2>

            {processedRequests.length === 0 && (
                <p>No processed requests.</p>
            )}

            <div className="request-grid">
                {processedRequests.map(displayRequest)}
            </div>

            {/* Completed Requests */}

            <h2>Completed Requests ({completedRequests.length})</h2>

            {completedRequests.length === 0 && (
                <p>No completed requests.</p>
            )}

            <div className="request-grid">
                {completedRequests.map(displayRequest)}
            </div>

            {/* Provider Profile */}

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