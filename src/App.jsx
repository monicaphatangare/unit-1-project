// Shared layout and routes for visitors and logged-in users.

import { useState } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import currentUser, { refreshCurrentUser } from "./currentUser";

import Header from "./components/Header";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./components/Home";
import About from "./components/About";
import ProviderSearch from "./components/ProviderSearch";
import IncomingRequest from "./components/IncomingRequest";
import SentRequests from "./components/SentRequests";
import ScheduledSessions from "./components/ScheduledSessions";
import Register from "./components/Register";
import Login from "./components/Login";
import MyProfile from "./components/MyProfile";

import "./App.css";

function App() {
    const [user, setUser] = useState(currentUser);

    // Refresh user's name and skills after saving a profile.
    function handleProfileUpdate() {
        setUser(refreshCurrentUser());
    }

    return (
        <>
            <Header />
            <Navbar user={user} />

            <main id="main-content">
                <Routes>
                    {/* Public pages */}

                    <Route path="/" element={<Home user={user} />} />
                    <Route path="/about" element={<About />} />

                    {user ? (
                        <>
                            {/* Pages for logged-in users */}

                            <Route
                                path="/discover"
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
                        </>
                    ) : (
                        <>
                            {/* Pages for visitors */}

                            <Route path="/login" element={<Login />} />

                            <Route path="/register" element={<Register />} />

                            <Route
                                path="*"
                                element={<Navigate to="/login" replace />}
                            />
                        </>
                    )}
                </Routes>
            </main>

            <Footer />
        </>
    );
}

export default App;