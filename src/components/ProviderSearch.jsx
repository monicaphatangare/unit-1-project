// Finds other users by the teaching skill entered in search.

import { useState } from "react";
import { getUsers } from "../utils/userStorage";
import currentUser from "../currentUser";
import ProviderProfile from "./ProviderProfile";
import validateSearch from "../utils/searchValidation";

import "./ProviderSearch.css";

function ProviderSearch() {
    // Get all registered users
    const providers = getUsers();

    // Store search information
    const [search, setSearch] = useState("");

    // Store selected provider
    const [selectedProvider, setSelectedProvider] = useState(null);

    // Validate search input
    const error = validateSearch(search);

    // Search providers by teaching skill
    function searchProviders(provider) {
        // Exclude logged-in user
        if (provider.id === currentUser.id) {
            return false;
        }

        // Convert teaching skills into an array
        const skills = (provider.teach || "")
            .toLowerCase()
            .split(",")
            .map(skill => skill.trim());

        // Match exact skill name
        return skills.includes(search.toLowerCase());
    }

    // Initially display no providers
    let filteredProviders = [];

    // Filter providers only when search is valid
    if (search !== "" && error === "") {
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

            {/* Search box */}

            <input
                className="search-input"
                type="text"
                placeholder="Search by skill..."
                aria-label="Search by skill"
                aria-invalid={error !== ""}
                value={search}
                onChange={event => setSearch(event.target.value)}
            />

            {/* Validation error */}

            {error !== "" && (
                <p className="search-error" role="alert">
                    {error}
                </p>
            )}

            {/* Number of matching providers */}

            {search !== "" && error === "" && (
                <p>{filteredProviders.length} partners found</p>
            )}

            {/* Display matching provider cards */}

            <div className="provider-grid">
                {filteredProviders.map(provider => (
                    <div
                        className="provider-card"
                        key={provider.id}
                    >
                        {/* Provider avatar */}

                        <div className="provider-avatar">
                            {provider.name.charAt(0)}
                        </div>

                        <h2>{provider.name}</h2>

                        <p className="designation">
                            {provider.designation || "Not provided"}
                        </p>

                        {/* Teaching skills */}

                        <p>
                            <strong>Skills to Teach:</strong>
                            <br />
                            {provider.teach || "Not provided"}
                        </p>

                        {/* Learning skills */}

                        <p>
                            <strong>Skills to Learn:</strong>
                            <br />
                            {provider.learn || "Not provided"}
                        </p>

                        <button
                            className="profile-button"
                            onClick={() => viewProfile(provider)}
                        >
                            View Profile
                        </button>
                    </div>
                ))}
            </div>

            {/* Initial search message */}

            {search === "" && (
                <p>Enter a skill to find learning partners.</p>
            )}

            {/* No matching providers */}

            {search !== "" &&
                error === "" &&
                filteredProviders.length === 0 && (
                    <p className="no-results">
                        No providers found.
                    </p>
            )}

            {/* Display selected provider profile */}

            {selectedProvider !== null && (
                <ProviderProfile
                    provider={selectedProvider}
                    searchedSkill={search}
                    onClose={closeProfile}
                />
            )}
        </div>
    );
}

export default ProviderSearch;