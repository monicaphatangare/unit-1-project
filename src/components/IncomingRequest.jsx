import { useState } from "react";
import currentUser from "../currentUser";
import { getUsers } from "../utils/userStorage";

import {
    getRequests,
    updateRequestStatus,
    cancelExchangeRequest
} from "../utils/exchangeRequest";

import ProviderProfile from "./ProviderProfile";
import "./IncomingRequest.css";

function IncomingRequest() {

    // Get users from LocalStorage
    const providers = getUsers();

    // Store requests
    const [requests, setRequests] = useState(getRequests());

    // Store selected provider
    const [selectedProvider, setSelectedProvider] = useState(null);

    // Store confirmation message
    const [message, setMessage] = useState("");

    // Get incoming requests for current user
    const incomingRequests = requests.filter(
        request => request.receiverId === currentUser.id
    );

    // Get pending requests
    const pendingRequests = incomingRequests.filter(
        request => request.status === "Pending"
    );

    // Get processed requests
    const processedRequests = incomingRequests.filter(request =>

        request.status === "Accepted" ||

        request.status === "Rejected" ||

        request.status === "Completed" ||

        request.status === "Cancelled"
    );


    // Accept or reject incoming request
    function handleRequest(requestId, status) {

        try {

            const updated = updateRequestStatus(
                requestId,
                currentUser.id,
                status
            );

            if (updated) {

                setRequests(getRequests());

                setMessage(
                    "Request " + status.toLowerCase() +
                    " successfully."
                );

            } else {

                setRequests(getRequests());

                setMessage("Unable to update request.");
            }

        } catch {

            setMessage(
                "Unable to update request. Please try again."
            );
        }
    }


    // Cancel accepted exchange
    function handleCancelExchange(requestId) {

        const confirmed = window.confirm(
            "Are you sure you want to cancel this exchange? " +
            "All remaining scheduled sessions will also be cancelled."
        );

        if (confirmed) {

            try {

                const cancelled = cancelExchangeRequest(
                    requestId,
                    currentUser.id
                );

                if (cancelled) {

                    setRequests(getRequests());

                    setMessage(
                        "Exchange cancelled successfully."
                    );

                } else {

                    setMessage(
                        "Unable to cancel exchange."
                    );
                }

            } catch {

                setMessage(
                    "Unable to cancel exchange. Please try again."
                );
            }
        }
    }


    // Display request card
    function displayRequest(request) {

        // Find sender
        const sender = providers.find(
            provider => provider.id === request.senderId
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

                        {sender ?
                            sender.name.charAt(0) : "?"}

                    </div>

                )}


                {/* Sender Name */}

                <h2>
                    {sender ?
                        sender.name : "Unknown member"}
                </h2>


                {/* Teaching Skill */}

                <p>
                    <strong>Offering to Teach: </strong>
                    {request.skillToTeach || "None"}
                </p>


                {/* Learning Skill */}

                <p>
                    <strong>Wants to Learn: </strong>
                    {request.skillToLearn}
                </p>


                {/* Introductory Message */}

                {request.message && (

                    <p>
                        <strong>Message: </strong>
                        {request.message}
                    </p>

                )}


                {/* Request Date */}

                <p>
                    <strong>Date: </strong>

                    {new Date(
                        request.createdDate
                    ).toLocaleDateString()}
                </p>


                {/* Request Status */}

                <p>
                    <strong>Status: </strong>

                    <span className={request.status.toLowerCase()}>

                        {request.status}

                    </span>
                </p>


                {/* View Sender Profile */}

                {sender && (

                    <button
                        type="button"
                        className="profile-button"
                        onClick={() =>
                            setSelectedProvider(sender)
                        }
                    >
                        View Profile
                    </button>

                )}


                {/* Accept and Reject Buttons */}

                {request.status === "Pending" && (

                    <div className="request-actions">

                        <button
                            type="button"
                            className="accept-button"
                            onClick={() =>
                                handleRequest(
                                    request.id,
                                    "Accepted"
                                )
                            }
                        >
                            Accept
                        </button>

                        <button
                            type="button"
                            className="reject-button"
                            onClick={() =>
                                handleRequest(
                                    request.id,
                                    "Rejected"
                                )
                            }
                        >
                            Reject
                        </button>

                    </div>

                )}


                {/* Cancel Accepted Exchange */}

                {request.status === "Accepted" && (

                    <button
                        type="button"
                        className="cancel-exchange-button"
                        onClick={() =>
                            handleCancelExchange(request.id)
                        }
                    >
                        Cancel Exchange
                    </button>

                )}


                {/* Completed Exchange */}

                {request.status === "Completed" && (

                    <>

                        {request.completedDate && (

                            <p>
                                <strong>Completed On: </strong>

                                {new Date(
                                    request.completedDate
                                ).toLocaleDateString()}
                            </p>

                        )}

                        <p className="completed">
                            Exchange completed successfully.
                        </p>

                    </>

                )}


                {/* Cancelled Exchange */}

                {request.status === "Cancelled" && (

                    <>

                        {request.cancelledDate && (

                            <p>
                                <strong>Cancelled On: </strong>

                                {new Date(
                                    request.cancelledDate
                                ).toLocaleDateString()}
                            </p>

                        )}

                        <p>
                            <strong>Cancelled By: </strong>

                            {request.cancelledBy === currentUser.id
                                ? "You"
                                : sender?.name || "Learner"}
                        </p>

                        <p className="cancelled">
                            Exchange cancelled.
                        </p>

                    </>

                )}

            </div>
        );
    }


    return (
        <div className="incoming-container">

            <h1>Incoming Requests</h1>


            {/* Confirmation Message */}

            {message && (

                <p role="status">
                    {message}
                </p>

            )}


            {/* No Incoming Requests */}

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