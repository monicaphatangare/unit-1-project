
import { useState } from "react";
import providers from "../providers";
import ProviderProfile from "./ProviderProfile";
import "./ProviderSearch.css";

function ProviderSearch() {

    // Store search information
    const [search, setSearch] = useState("");

    // Store selected provider information
    const [selectedProvider, setSelectedProvider] = useState(null);

    // Function to search providers by teaching skills
    function searchProviders(provider) {
        return provider.teach.toLowerCase()
            .includes(search.trim().toLowerCase());
    }

    // Filter providers
    const filteredProviders = providers.filter(searchProviders);

    // Function to open provider profile
    function viewProfile(provider) {
        setSelectedProvider(provider);
    }

    // Function to close provider profile
    function closeProfile() {
        setSelectedProvider(null);
    }

    // Return JSX
    return (
        <div className="discover-container">

            <h1>Discover Partners</h1>

            <p>
                Find partners who can teach the skills
                you want to learn.
            </p>

            {/* Search Box */}

            <input
                className="search-input"
                type="text"
                placeholder="Search by skill..."
                aria-label="Search by skill"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
            />

            <p>{filteredProviders.length} partners found</p>

            {/* Provider Cards */}

            <div className="provider-grid">

                {filteredProviders.map((provider) => (

                    <div className="provider-card" key={provider.id}>

                        {/* Provider Avatar */}

                        <div className="provider-avatar">
                            {provider.name.charAt(0)}
                        </div>

                        {/* Provider Name */}

                        <h2>{provider.name}</h2>

                        {/* Provider Designation */}

                        <p className="designation">
                            {provider.designation}
                        </p>

                        {/* Teaching Skills */}

                        <p>
                            <strong>Skills to Teach:</strong>
                            <br />
                            {provider.teach}
                        </p>

                        {/* Learning Skills */}

                        <p>
                            <strong>Skills to Learn:</strong>
                            <br />
                            {provider.learn}
                        </p>

                        {/* View Profile Button */}

                        <button
                            className="profile-button"
                            onClick={() => viewProfile(provider)}
                        >
                            View Profile
                        </button>

                    </div>

                ))}

            </div>

            {/* No Results Message */}

            {filteredProviders.length === 0 && (
                <p className="no-results">
                    No providers found.
                </p>
            )}

            {/* Selected Provider Profile */}

            {selectedProvider !== null && (
                <ProviderProfile
                    provider={selectedProvider}
                    onClose={closeProfile}
                />
            )}

        </div>
    );
}

export default ProviderSearch;
