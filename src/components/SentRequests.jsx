// Displays sent requests and allows learners to complete exchanges.

import { useState } from "react";
import { getUsers } from "../utils/userStorage";
import currentUser from "../currentUser";

import {
    getRequests,
    canCompleteExchange,
    completeExchangeRequest
} from "../utils/exchangeRequest";

import ConfirmModal from "./ConfirmModal";
import ScheduleSession from "./ScheduleSession";

import "./IncomingRequest.css";

function SentRequests() {
    // Get registered users
    const providers = getUsers();

    // Store exchange requests
    const [requests, setRequests] = useState(getRequests());

    // Store confirmation message
    const [message, setMessage] = useState("");

    // Store request ID selected for completion
    const [confirmId, setConfirmId] = useState(null);

    // Get requests sent by current user
    const sentRequests = requests.filter(
        request => request.senderId === currentUser.id
    );

    // Separate requests based on their status
    const pendingRequests = sentRequests.filter(
        request => request.status === "Pending"
    );

    const acceptedRequests = sentRequests.filter(
        request => request.status === "Accepted"
    );

    const rejectedRequests = sentRequests.filter(
        request => request.status === "Rejected"
    );

    const completedRequests = sentRequests.filter(
        request => request.status === "Completed"
    );

    // Retain previously cancelled exchange history
    const cancelledRequests = sentRequests.filter(
        request => request.status === "Cancelled"
    );

    // Check whether exchange can be completed
    function handleCompleteExchange(requestId) {
        if (!canCompleteExchange(requestId, currentUser.id)) {
            setMessage(
                "At least one non-cancelled session must exist " +
                "and all must have ended."
            );

            return;
        }

        // Open confirmation modal
        setConfirmId(requestId);
    }

    // Complete exchange after user confirms
    function confirmComplete() {
        try {
            const saved = completeExchangeRequest(
                confirmId,
                currentUser.id
            );

            // Refresh request list
            setRequests(getRequests());

            if (saved) {
                setMessage("Exchange completed successfully.");
            } else {
                setMessage("Unable to complete exchange.");
            }
        } catch {
            setMessage(
                "Unable to complete exchange. Please try again."
            );
        }

        // Close confirmation modal
        setConfirmId(null);
    }

    // Display individual request card
    function displayRequest(request) {
        // Find receiver information
        const receiver = providers.find(
            provider => provider.id === request.receiverId
        );

        return (
            <div className="request-card" key={request.id}>

                {/* Receiver avatar */}

                {receiver && receiver.profilePicture ? (
                    <img
                        className="sender-picture"
                        src={receiver.profilePicture}
                        alt={receiver.name}
                    />
                ) : (
                    <div className="provider-avatar">
                        {receiver ? receiver.name.charAt(0) : "?"}
                    </div>
                )}

                {/* Receiver name */}

                <h3>
                    {receiver ? receiver.name : "Unknown member"}
                </h3>

                <p>
                    <strong>Offering to Teach: </strong>
                    {request.skillToTeach || "None"}
                </p>

                <p>
                    <strong>Wants to Learn: </strong>
                    {request.skillToLearn}
                </p>

                {/* Optional introductory message */}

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

                {/* Schedule sessions only for accepted exchanges */}

                {request.status === "Accepted" && (
                    <>
                        <ScheduleSession
                            request={request}
                            onUpdate={() =>
                                setRequests(getRequests())
                            }
                        />

                        {/* Complete exchange button */}

                        <button
                            type="button"
                            className="complete-button"
                            onClick={() =>
                                handleCompleteExchange(request.id)
                            }
                        >
                            Complete Exchange
                        </button>
                    </>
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

                {/* Previously cancelled exchange history */}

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
            <h1>Sent Requests</h1>

            {/* Display confirmation message */}

            {message && (
                <p role="status">{message}</p>
            )}

            <p>{sentRequests.length} requests sent</p>

            {sentRequests.length === 0 && (
                <p>You have no sent requests.</p>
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

            {/* Accepted Requests */}

            <h2>
                Accepted Requests ({acceptedRequests.length})
            </h2>

            {acceptedRequests.length === 0 && (
                <p>No accepted requests.</p>
            )}

            <div className="request-grid">
                {acceptedRequests.map(displayRequest)}
            </div>

            {/* Rejected Requests */}

            <h2>
                Rejected Requests ({rejectedRequests.length})
            </h2>

            {rejectedRequests.length === 0 && (
                <p>No rejected requests.</p>
            )}

            <div className="request-grid">
                {rejectedRequests.map(displayRequest)}
            </div>

            {/* Completed Requests */}

            <h2>
                Completed Requests ({completedRequests.length})
            </h2>

            {completedRequests.length === 0 && (
                <p>No completed requests.</p>
            )}

            <div className="request-grid">
                {completedRequests.map(displayRequest)}
            </div>

            {/* Previously Cancelled Requests */}

            <h2>
                Cancelled Requests ({cancelledRequests.length})
            </h2>

            {cancelledRequests.length === 0 && (
                <p>No cancelled requests.</p>
            )}

            <div className="request-grid">
                {cancelledRequests.map(displayRequest)}
            </div>

            {/* Reusable confirmation modal */}

            {confirmId !== null && (
                <ConfirmModal
                    title="Complete Exchange"
                    message="Complete this exchange? No more sessions can be scheduled."
                    onConfirm={confirmComplete}
                    onClose={() => setConfirmId(null)}
                />
            )}
        </div>
    );
}

export default SentRequests;