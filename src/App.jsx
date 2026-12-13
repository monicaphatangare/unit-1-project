import { Routes, Route, Navigate } from "react-router-dom";

import currentUser from "./currentUser";

import Header from "./components/Header";
import Navbar from "./components/Navbar";
import ProviderSearch from "./components/ProviderSearch";
import IncomingRequest from "./components/IncomingRequest";
import SentRequests from "./components/SentRequests";
import ScheduledSessions from "./components/ScheduledSessions";
import Register from "./components/Register";
import Login from "./components/Login";

function App() {

    // If user is not logged in
    if (!currentUser) {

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

                <Route
                    path="*"
                    element={<Navigate to="/" replace />}
                />

            </Routes>
        </>
    );
}

export default App;