import { useState } from "react";
import { getUsers } from "../utils/userStorage";
import currentUser from "../currentUser";
import {
    getRequests,
    canCompleteExchange,
    completeExchangeRequest
} from "../utils/exchangeRequest";
import ScheduleSession from "./ScheduleSession";
import "./IncomingRequest.css";

function SentRequests() {

    const providers = getUsers();

    const [requests, setRequests] = useState(getRequests());
    const [message, setMessage] = useState("");

    // Get current user's sent requests
    const sentRequests = requests.filter(
        (request) => request.senderId === currentUser.id
    );

    const pendingRequests = sentRequests.filter(
        (request) => request.status === "Pending"
    );

    const acceptedRequests = sentRequests.filter(
        (request) => request.status === "Accepted"
    );

    const rejectedRequests = sentRequests.filter(
        (request) => request.status === "Rejected"
    );

    // Completed requests
    const completedRequests = sentRequests.filter(
        (request) => request.status === "Completed"
    );

    // Complete exchange
    function handleComplete(request) {

        setMessage("");

        // Check completion eligibility
        if (!canCompleteExchange(request.id, currentUser.id)) {

            alert(
                "At least one session must have ended and no active sessions should remain."
            );

            return;
        }

        const confirmed = window.confirm(
            "Have you finished learning " +
            request.skillToLearn +
            "? Once completed, you must send a new request to schedule more sessions."
        );

        if (!confirmed) {
            return;
        }

        try {

            const completed = completeExchangeRequest(
                request.id,
                currentUser.id
            );

            setRequests(getRequests());

            if (completed) {

                setMessage("Skill exchange completed successfully!");

            } else {

                setMessage("Unable to complete exchange.");
            }

        } catch {

            setMessage("Unable to save exchange request.");
        }
    }

    // Display request card
    function displayRequest(request) {

        const receiver = providers.find(
            (provider) => provider.id === request.receiverId
        );

        return (
            <div className="request-card" key={request.id}>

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

                <h2>
                    {receiver ? receiver.name : "Unknown member"}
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

                {/* Only accepted requests allow scheduling */}

                {request.status === "Accepted" && (

                    <>

                        <ScheduleSession
                            request={request}
                            onUpdate={() => setRequests(getRequests())}
                        />

                        {/* Complete Exchange */}

                        <button
                            className="complete-button"
                            onClick={() => handleComplete(request)}
                        >
                            Complete Exchange
                        </button>

                    </>

                )}

                {/* Completed request information */}

                {request.status === "Completed" && (

                    <>

                        {request.completedDate && (
                            <p>
                                <strong>Completed Date: </strong>
                                {new Date(
                                    request.completedDate
                                ).toLocaleDateString()}
                            </p>
                        )}

                        <p className="completed">
                            Eligible for feedback
                        </p>

                        <p>
                            Send a new exchange request to
                            schedule additional sessions.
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

            {message && <p role="status">{message}</p>}

            {sentRequests.length === 0 && (
                <p>You have no sent requests.</p>
            )}

            {/* Pending Requests */}

            <h2>Pending Requests ({pendingRequests.length})</h2>

            {pendingRequests.length === 0 && (
                <p>No pending requests.</p>
            )}

            <div className="request-grid">
                {pendingRequests.map(displayRequest)}
            </div>

            {/* Accepted Requests */}

            <h2>Accepted Requests ({acceptedRequests.length})</h2>

            {acceptedRequests.length === 0 && (
                <p>No accepted requests.</p>
            )}

            <div className="request-grid">
                {acceptedRequests.map(displayRequest)}
            </div>

            {/* Rejected Requests */}

            <h2>Rejected Requests ({rejectedRequests.length})</h2>

            {rejectedRequests.length === 0 && (
                <p>No rejected requests.</p>
            )}

            <div className="request-grid">
                {rejectedRequests.map(displayRequest)}
            </div>

            {/* Completed Requests */}

            <h2>Completed Requests ({completedRequests.length})</h2>

            {completedRequests.length === 0 && (
                <p>No completed requests.</p>
            )}

            <div className="request-grid">
                {completedRequests.map(displayRequest)}
            </div>

        </div>
    );
}

export default SentRequests;