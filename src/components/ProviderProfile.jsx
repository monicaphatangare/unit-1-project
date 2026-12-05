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
                    <a href={"mailto:" + provider.email}>
                        {provider.email}
                    </a>
                </p>

                <p>
                    <strong>LinkedIn: </strong>
                    <a
                        href={provider.linkedIn}
                        target="_blank"
                        rel="noopener noreferrer"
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

                <hr />

                {/* Provider Availability */}

                <h3>Availability</h3>

                <p>
                    <strong>Time Zone: </strong>
                    {provider.timeZone}
                </p>

                {provider.availability.map((slot, index) => (

                    <div className="availability-slot" key={index}>

                        <strong>{slot.day}: </strong>

                        {slot.startTime} - {slot.endTime}

                    </div>

                ))}

                {/* No Availability Message */}

                {provider.availability.length === 0 && (
                    <p>Availability not provided.</p>
                )}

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