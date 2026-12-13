import { useState } from "react";
import { getUsers } from "../utils/userStorage";
import currentUser from "../currentUser";
import ProviderProfile from "./ProviderProfile";
import validateSearch from "../utils/searchValidation";
import "./ProviderSearch.css";

function ProviderSearch() {

    // Store search information
    const [search, setSearch] = useState("");

    // Store selected provider information
    const [selectedProvider, setSelectedProvider] = useState(null);

    // Get all users from LocalStorage
    const providers = getUsers();

    // Validate search input
    const error = validateSearch(search);

    // Search providers by teaching skills
    function searchProviders(provider) {

        // Do not display logged-in user
        if (provider.id === currentUser.id) {
            return false;
        }

        // Get teaching skills
        const skills = (provider.teach || "")
            .toLowerCase()
            .split(",")
            .map(skill => skill.trim());

        // Match searched skill
        return skills.includes(search.toLowerCase());
    }

    // Initially do not display providers
    let filteredProviders = [];

    // Display providers only when search is valid
    if (search !== "" && error === "") {

        filteredProviders = providers.filter(searchProviders);
    }

    // Open provider profile
    function viewProfile(provider) {

        console.log("Selected provider:", provider);

        setSelectedProvider(provider);
    }

    // Close provider profile
    function closeProfile() {

        setSelectedProvider(null);
    }

    return (
        <div className="discover-container">

            <h1>Discover Partners</h1>

            <p>Find partners who can teach the skills you want to learn.</p>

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

            {/* Initial Message */}

            {search === "" && (
                <p>Enter a skill you want to learn.</p>
            )}

            {/* Validation Error */}

            {error !== "" && (
                <p className="search-error" role="alert">
                    {error}
                </p>
            )}

            {/* Provider Count */}

            {search !== "" && error === "" && (
                <p>{filteredProviders.length} partners found</p>
            )}

            {/* Provider Cards */}

            <div className="provider-grid">

                {filteredProviders.map((provider) => (

                    <div className="provider-card" key={provider.id}>

                        {/* Provider Avatar */}

                        <div className="provider-avatar">
                            {(provider.name || "User").charAt(0)}
                        </div>

                        {/* Provider Name */}

                        <h2>{provider.name}</h2>

                        {/* Profession */}

                        <p className="designation">
                            {provider.designation || "Not provided"}
                        </p>

                        {/* Teaching Skills */}

                        <p>
                            <strong>Skills to Teach:</strong>
                            <br />
                            {provider.teach || "Not provided"}
                        </p>

                        {/* Learning Skills */}

                        <p>
                            <strong>Skills to Learn:</strong>
                            <br />
                            {provider.learn || "Not provided"}
                        </p>

                        {/* View Profile Button */}

                        <button
                            type="button"
                            className="profile-button"
                            onClick={() => viewProfile(provider)}
                        >
                            View Profile
                        </button>

                    </div>

                ))}

            </div>

            {/* No Results Message */}

            {search !== "" &&
                error === "" &&
                filteredProviders.length === 0 && (

                    <p className="no-results">
                        No providers found.
                    </p>

                )}

            {/* Open Selected Provider Profile */}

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