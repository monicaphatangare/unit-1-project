import { useState } from "react";
import providers from "../providers";
import currentUser from "../currentUser";
import { getRequests } from "../utils/exchangeRequest";
import ProviderProfile from "./ProviderProfile";
import "./IncomingRequest.css";

function IncomingRequests() {

    // Store selected sender
    const [selectedProvider, setSelectedProvider] = useState(null);

   // Get all requests
   const requests = getRequests();
   
   // Filter incoming requests
   const IncomingRequests = requests.filter(
        (request) => request.receiverId === currentUser.id
   );

   // Find sender information
   function findSender(senderId) {
    return providers.find(
        (provider) => provider.id === senderId
    );
   }

   return (
    <div className="incoming=container">
        <h1>Incoming Request</h1>

        <p>Review request recevied from other member.</p>
        <p>{IncomingRequests.length} requests received</p>

        {/* No Incoming Request */}

        {IncomingRequests.length === 0 && (
            <p>You have no incoming requests.</p>
        )}

        {/* Incoming Request Cards */}
        <div className="request-grid">
            {IncomingRequests.map((request) => {
                const sender = findSender(request.senderId);

                return (
                    <div className="request-card" key={request.id}>

                        {/* Sender Avatar*/}

                        {sender && sender.profilePicture ? (
                            <img className="sender-picture" 
                            src="{sender.profilePicture}" 
                            alt="{sender.name}" 
                            />
                        ) : (
                            <div className="provider-avatar">
                                {sender ? sender.name.charAt(0) : "?"}
                            </div>    
                        )}

                        {/* Sender Name */}

                        <h2>

                        {/* Teaching Skill */}

                        </h2>

                        <p>
                            <strong> Offering to Teach: </strong>
                            {request.skillToTeach || "None"}
                        </p>

                        {/* Learning Skill */} 

                        <p>
                           <strong>Whats to Learn: </strong>
                           {request.skillToLearn}
                        </p>

                        {/* Optional Message */}
                        {request.message && (
                            <p>
                                <strong>Message: </strong>
                                {request.message}
                            </p>
                        )}

                        {/* Creation Date */}

                        <p>
                            <strong>Date: </strong>
                            {new Date(request.createdDate).toLocaleDateString()}
                        </p>

                        {/* Request Status */}

                        <p>
                            <strong>Status: </strong>
                            <span className={
                                request.status === "Pending" ? "pending-status" : ""
                            }>
                                {request.status}
                            </span>
                        </p>

                        {/* View Sender Profile */}

                        {sender && (
                            <button
                                className="profile-button"
                                onClick={() => setSelectedProvider(sender)}>
                                    View Profile
                                </button>
                        )}

                        
                    </div>
                );
            })}
        </div>
        {/* Display Sender Profile */}

        {selectedProvider !== null && (
            <ProviderProfile 
                provider={selectedProvider}
                onClose={() => setSelectedProvider(null)}
                />
        )}
    </div>
   );

}
export default IncomingRequests;