import { useState } from "react";
import providers from "../providers";
import currentUser from "../currentUser";
import { getRequests } from "../utils/exchangeRequest";
import ScheduleSession from "./ScheduleSession";
import "./IncomingRequest.css";

function SentRequests() {

    // Store requests
    const [requests, setRequests] = useState(getRequests());

    // Filter sent requests
    const sentRequests = requests.filter(
        (request) => request.senderId === currentUser.id
    );

    // Filter pending requests
    const pendingRequests = sentRequests.filter(
        (request) => request.status === "Pending"
    );

    // Filter accepted requests
    const acceptedRequests = sentRequests.filter(
        (request) => request.status === "Accepted"
    );

    // Filter rejected requests
    const rejectedRequests = sentRequests.filter(
        (request) => request.status === "Rejected"
    );

    // Display request card
    function displayRequest(request) {

        const receiver = providers.find(
            (provider) => provider.id === request.receiverId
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
                        {receiver ? receiver.name.charAt(0) : "?"}
                    </div>
                )}

                {/* Receiver Name */}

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

                {/* Schedule only accepted requests */}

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

            <h1>Sent Requests</h1>

            <p>{sentRequests.length} requests sent</p>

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

        </div>
    );
}

export default SentRequests;