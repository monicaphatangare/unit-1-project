import { useState } from "react";
import providers from "../providers";
import ProviderProfile from "./ProviderProfile";
import validateSearch from "../utils/searchValidation";
import "./ProviderSearch.css";

function ProviderSearch() {

    // Store search information
    const [search, setSearch] = useState("");

    // Store selected provider information
    const [selectedProvider, setSelectedProvider] = useState(null);

    // Validate search input
    const error = validateSearch(search);

    // Search providers by exact teaching skill
    function searchProviders(provider) {

        // Show all providers when search is empty
        if (search === "") {
            return true;
        }

        // Separate teaching skills
        const skills = provider.teach.toLowerCase().split(", ");

        // Match exact skill name
        return skills.includes(search.toLowerCase());
    }

    // Filter providers only if search is valid
    let filteredProviders = [];

    if (error === "") {
        filteredProviders = providers.filter(searchProviders);
    }

    // Open provider profile
    function viewProfile(provider) {
        setSelectedProvider(provider);
    }

    // Close provider profile
    function closeProfile() {
        setSelectedProvider(null);
    }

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
                aria-invalid={error !== ""}
                value={search}
                onChange={(event) => setSearch(event.target.value)}
            />

            {/* Validation Error */}

            {error !== "" && (
                <p className="search-error" role="alert">
                    {error}
                </p>
            )}

            {/* Provider Count */}

            {error === "" && (
                <p>{filteredProviders.length} partners found</p>
            )}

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

            {error === "" && filteredProviders.length === 0 && (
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