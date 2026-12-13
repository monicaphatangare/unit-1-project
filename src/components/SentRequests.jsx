import { useState } from "react";
import currentUser from "../currentUser";
import { getUsers } from "../utils/userStorage";

import {
    getRequests,
    canCompleteExchange,
    completeExchangeRequest,
    cancelExchangeRequest
} from "../utils/exchangeRequest";

import ScheduleSession from "./ScheduleSession";
import "./IncomingRequest.css";

function SentRequests() {

    // Get users from LocalStorage
    const providers = getUsers();

    // Store requests
    const [requests, setRequests] = useState(getRequests());

    // Store confirmation message
    const [message, setMessage] = useState("");

    // Get requests sent by current user
    const sentRequests = requests.filter(
        request => request.senderId === currentUser.id
    );

    // Get pending requests
    const pendingRequests = sentRequests.filter(
        request => request.status === "Pending"
    );

    // Get accepted requests
    const acceptedRequests = sentRequests.filter(
        request => request.status === "Accepted"
    );

    // Get rejected requests
    const rejectedRequests = sentRequests.filter(
        request => request.status === "Rejected"
    );

    // Get completed requests
    const completedRequests = sentRequests.filter(
        request => request.status === "Completed"
    );

    // Get cancelled requests
    const cancelledRequests = sentRequests.filter(
        request => request.status === "Cancelled"
    );


    // Complete accepted exchange
    function handleCompleteExchange(requestId) {

        // Check whether exchange can be completed
        if (!canCompleteExchange(requestId, currentUser.id)) {

            setMessage(
                "At least one learning session must be completed " +
                "and all remaining sessions must have ended."
            );

            return;
        }

        const confirmed = window.confirm(
            "Are you sure you want to complete this exchange? " +
            "You will not be able to schedule additional sessions."
        );

        if (confirmed) {

            try {

                const completed = completeExchangeRequest(
                    requestId,
                    currentUser.id
                );

                if (completed) {

                    setRequests(getRequests());

                    setMessage(
                        "Exchange completed successfully."
                    );

                } else {

                    setMessage(
                        "Unable to complete exchange."
                    );
                }

            } catch {

                setMessage(
                    "Unable to complete exchange. Please try again."
                );
            }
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

        // Find receiver
        const receiver = providers.find(
            provider => provider.id === request.receiverId
        );

        return (
            <div className="request-card" key={request.id}>

                {/* Receiver Avatar */}

                {receiver && receiver.profilePicture ? (

                    <img
                        className="sender-picture"
                        src={receiver.profilePicture}
                        alt={receiver.name}
                    />

                ) : (

                    <div className="provider-avatar">

                        {receiver ?
                            receiver.name.charAt(0) : "?"}

                    </div>

                )}


                {/* Receiver Name */}

                <h2>
                    {receiver ?
                        receiver.name : "Unknown member"}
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


                {/* Accepted Exchange Actions */}

                {request.status === "Accepted" && (

                    <>

                        {/* Schedule Learning Session */}

                        <ScheduleSession
                            request={request}
                            onUpdate={() =>
                                setRequests(getRequests())
                            }
                        />


                        {/* Complete Exchange */}

                        <button
                            type="button"
                            className="complete-button"
                            onClick={() =>
                                handleCompleteExchange(request.id)
                            }
                        >
                            Complete Exchange
                        </button>


                        {/* Cancel Exchange */}

                        <button
                            type="button"
                            className="cancel-exchange-button"
                            onClick={() =>
                                handleCancelExchange(request.id)
                            }
                        >
                            Cancel Exchange
                        </button>

                    </>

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

                        <p>
                            You can send a new exchange request.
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
                                : receiver?.name || "Provider"}
                        </p>

                        <p className="cancelled">
                            Exchange cancelled.
                        </p>

                        <p>
                            You can send a new exchange request.
                        </p>

                    </>

                )}

            </div>
        );
    }


    return (
        <div className="incoming-container">

            <h1>Sent Requests</h1>

            <p>{sentRequests.length} requests sent</p>


            {/* Confirmation Message */}

            {message && (

                <p role="status">
                    {message}
                </p>

            )}


            {/* No Requests */}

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


            {/* Cancelled Requests */}

            <h2>
                Cancelled Requests ({cancelledRequests.length})
            </h2>

            {cancelledRequests.length === 0 && (

                <p>No cancelled requests.</p>

            )}

            <div className="request-grid">

                {cancelledRequests.map(displayRequest)}

            </div>

        </div>
    );
}

export default SentRequests;