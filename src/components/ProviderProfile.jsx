function ProviderProfile({ provider, onClose }) {
    return (
        <div className="modal-overlay">

            <div
                className="profile-modal"
                role="dialog"
                aria-modal="true"
                aria-labelledby="profile-title"
            >
                <h2 id="profile-title">Partner Profile</h2>
                <div className="provider-avatar">
                    {provider.name.charAt(0)}
                </div>

                <h2>{provider.name}</h2>

                <p className="designation">
                    {provider.designation}
                </p>

                <p>
                    <strong>Location: </strong>
                    {provider.location}
                </p>

                <p>
                    <strong>Email: </strong>

                    <a href={'mailto:${provider.email}'}>
                        {provider.email}
                    </a>
                </p>

                <p>
                    <strong>LinkedIn: </strong>
                    <a href={provider.linkedIn}
                       target="_blank"
                       rel="noopener norererrer"
                       >
                        View LinkedIn Profile
                    </a>
                </p>
                <hr />

                <p>
                    <strong>Skills to Teach: </strong>
                    {provider.teach}
                </p>

                <p>
                    <strong>Skills to Learn: </strong>
                    {provider.learn}
                </p>

                <button
                    className="close-button"
                    onClick={onClose}
                >
                    Close Profile
                </button>

            </div>
        </div>
    );
}

export default ProviderProfile;