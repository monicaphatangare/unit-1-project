import { useState } from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import currentUser, { refreshCurrentUser } from "./currentUser";

import Header from "./components/Header";
import Navbar from "./components/Navbar";
import ProviderSearch from "./components/ProviderSearch";
import IncomingRequest from "./components/IncomingRequest";
import SentRequests from "./components/SentRequests";
import ScheduledSessions from "./components/ScheduledSessions";
import Register from "./components/Register";
import Login from "./components/Login";

// NEW - My Profile
import MyProfile from "./components/MyProfile";

function App() {

    // Store logged-in user information
    const [user, setUser] = useState(currentUser);

    // NEW - Refresh user after profile update
    function handleProfileUpdate() {

        const updatedUser = refreshCurrentUser();

        setUser(updatedUser);
    }

    // If user is not logged in
    if (!user) {

        return (
            <>
                <Header />

                <Routes>

                    <Route
                        path="/login"
                        element={<Login />}
                    />

                    <Route
                        path="/register"
                        element={<Register />}
                    />

                    <Route
                        path="*"
                        element={<Navigate to="/login" replace />}
                    />

                </Routes>
            </>
        );
    }

    // If user is logged in
    return (
        <>
            <Header />

            <Navbar />

            <Routes>

                <Route
                    path="/"
                    element={<ProviderSearch />}
                />

                <Route
                    path="/incoming-requests"
                    element={<IncomingRequest />}
                />

                <Route
                    path="/sent-requests"
                    element={<SentRequests />}
                />

                <Route
                    path="/scheduled-sessions"
                    element={<ScheduledSessions />}
                />

                {/* NEW - My Profile Route */}

                <Route
                    path="/my-profile"
                    element={
                        <MyProfile
                            onProfileUpdate={handleProfileUpdate}
                        />
                    }
                />

                <Route
                    path="*"
                    element={<Navigate to="/" replace />}
                />

            </Routes>
        </>
    );
}

export default App;