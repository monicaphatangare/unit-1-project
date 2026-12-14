import { useEffect, useRef } from "react";
import "./ConfirmModal.css";

// Reusable confirmation popup

function ConfirmModal({ title, message, onConfirm, onClose }) {
    // Store reference to the HTML dialog element
    const dialog = useRef(null);

    // Open dialog when component appears
    useEffect(() => {
        const element = dialog.current;

        // Open modal and prevent background interaction
        element.showModal();

        // Close dialog when component is removed
        return () => element.close();
    }, []);

    // Close modal when Escape key is pressed
    function handleEscape(event) {
        event.preventDefault();
        onClose();
    }

    return (
        <dialog
            ref={dialog}
            className="confirm-modal"
            aria-labelledby="confirm-title"
            onCancel={handleEscape}
        >
            <h2 id="confirm-title">{title}</h2>

            <p>{message}</p>

            <div className="confirm-actions">
                <button
                    type="button"
                    className="confirm-back"
                    autoFocus
                    onClick={onClose}
                >
                    Go Back
                </button>

                <button
                    type="button"
                    className="confirm-yes"
                    onClick={onConfirm}
                >
                    Confirm
                </button>
            </div>
        </dialog>
    );
}

export default ConfirmModal;