import { useState } from "react";
import providers from "../providers";
import currentUser from "../currentUser";
import { getRequests } from "../utils/exchangeRequest";
import ScheduleSession from "./ScheduleSession";
import "./IncomingRequest.css";

function SentRequests() {

    const [requests, setRequests] = useState(getRequests());

    // Get requests sent by current user
    const sentRequests = requests.filter(
        (request) => request.senderId === currentUser.id
    );

    return (
        <div className="incoming-container">

            <h1>Sent Requests</h1>

            <p>{sentRequests.length} requests sent</p>

            {sentRequests.length === 0 && (
                <p>You have no sent requests.</p>
            )}

            <div className="request-grid">

                {sentRequests.map((request) => {

                    const receiver = providers.find(
                        (provider) => provider.id === request.receiverId
                    );

                    return (
                        <div className="request-card" key={request.id}>

                            <h2>
                                {receiver
                                    ? receiver.name
                                    : "Unknown member"}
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
                                {new Date(request.createdDate)
                                    .toLocaleDateString()}
                            </p>

                            <p>
                                <strong>Status: </strong>

                                <span className={request.status.toLowerCase()}>
                                    {request.status}
                                </span>
                            </p>

                            {request.status === "Accepted" && (
                                <ScheduleSession
                                    request={request}
                                    onUpdate={() => setRequests(getRequests())}
                                />
                            )}

                        </div>
                    );
                })}

            </div>

        </div>
    );
}

export default SentRequests;