import { Routes, Route} from "react-router-dom";
import Header from './components/Header';
import Navbar from "./components/Navbar";
import ProviderSearch from './components/ProviderSearch.jsx';
import IncomingRequests from './components/IncomingRequest';

function App() {

  return (
    <>
      <Header />
      <Navbar />
      <Routes>
        
        <Route
          path="/"
          element={<ProviderSearch/>}
        />
        
        <Route
          path="/incoming-requests"
          element={<IncomingRequests/>}
        />

      </Routes>
    </>
  );
}

export default App;