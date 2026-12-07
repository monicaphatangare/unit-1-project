import { Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Navbar from "./components/Navbar";
import ProviderSearch from "./components/ProviderSearch";
import IncomingRequest from "./components/IncomingRequest";
import SentRequests from "./components/SentRequests";

function App() {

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

            </Routes>
        </>
    );
}

export default App;