// src/App.js
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// Pages / Components
import MyParticipations from "./pages/MyParticipations";
import Welcome from "./pages/welcome";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import VolunteerDashboard from "./pages/VolunteerDashboard";
import OrganizationDashboard from "./pages/OrganizationDashboard";
import AdminDashboard from "./pages/AdminDashboard";

// Top bar linked pages
import FeaturesPage from "./pages/FeaturesPage";
import EventsPage from "./pages/EventsPage";
import VolunteersPage from "./pages/VolunteersPage";
import ReportsPage from "./pages/ReportsPage";
import MessagesPage from "./pages/MessagesPage";

function App() {
  return (
    <Router>
      <Routes>

        {/* Default route -> welcome page */}
        <Route path="/" element={<Welcome />} />

        {/* Auth routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

  {/* Dashboards */}
  <Route path="/VolunteerDashboard" element={<VolunteerDashboard />} />
        <Route path="/organization" element={<OrganizationDashboard />} />
        <Route path="/admin" element={<AdminDashboard />} />

        {/* Navbar routes (linked from OrganizationDashboard) */}
        <Route path="/features" element={<FeaturesPage />} />
        <Route path="/myevents" element={<EventsPage />} />

        <Route path="/participation" element={<MyParticipations />} />

        
        <Route path="/volunteers" element={<VolunteersPage />} />
        <Route path="/reports" element={<ReportsPage />} />
        <Route path="/messages" element={<MessagesPage />} />

        {/* Fallback route */}
        <Route path="*" element={<Login />} />
      </Routes>
    </Router>
  );
}

export default App;
