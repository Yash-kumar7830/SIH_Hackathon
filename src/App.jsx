import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./components/auth/Login";
import  HomeDashboard  from "./components/HomeDashboard.jsx";
import CitizenDisasterApp from "./components/CitizenDisasterApp";
import UploadDisaster from "./components/UploadDisaster";
import Settings from "./components/Settings.jsx"; // <-- Add this line
import Notifications from "./components/Notifications.jsx";
import ProfileDashboard from "./components/ProfileDashboard";


function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/HomeDashboard" element={<HomeDashboard />} />
        <Route path="/citizen-map" element={<CitizenDisasterApp />} />
        <Route path="/upload" element={<UploadDisaster />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/notifications" element={<Notifications />} />
        <Route path="/profile" element={<ProfileDashboard />} />

      </Routes>
    </Router>
  );
}

export default App;
