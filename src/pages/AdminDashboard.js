// src/pages/AdminDashboard.js
import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  FaUserCircle,
  FaUsers,
  FaBuilding,
  FaCalendarAlt,
  FaUserCheck,
  FaFileAlt,
  FaDownload,
  FaBullhorn,
  FaCog,
  FaBell,
  FaSignOutAlt,
  FaShieldAlt,
} from "react-icons/fa";

function AdminDashboard() {
  const location = useLocation();

  const [users, setUsers] = useState([]);
  const [organizations, setOrganizations] = useState([]);
  const [events, setEvents] = useState([]);
  const [volunteers, setVolunteers] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [showNotifications, setShowNotifications] = useState(false);

  const appName = "Volunteer Coordination App";

  const navItems = [
    { name: "Dashboard", path: "/admin", icon: <FaUsers /> },
    { name: "User Management", path: "/users", icon: <FaUserCircle /> },
    { name: "Organization Management", path: "/organizations", icon: <FaBuilding /> },
    { name: "Event Management", path: "/events", icon: <FaCalendarAlt /> },
    { name: "Volunteer Tracking", path: "/volunteers", icon: <FaUserCheck /> },
    { name: "Chat Moderation", path: "/moderation", icon: <FaShieldAlt /> },
    { name: "Certificates", path: "/certificates", icon: <FaDownload /> },
    { name: "Communication", path: "/messages", icon: <FaBullhorn /> },
    { name: "Settings", path: "/settings", icon: <FaCog /> },
  ];

  // Fetch notifications from backend or state
  useEffect(() => {
    async function fetchNotifications() {
      try {
        // Replace with your API endpoint
        const response = await fetch("/api/notifications"); 
        const data = await response.json();
        setNotifications(data);
      } catch (error) {
        console.error("Failed to fetch notifications:", error);
      }
    }

    fetchNotifications();

    // Optional: poll every 30 seconds for new notifications
    const interval = setInterval(fetchNotifications, 30000);
    return () => clearInterval(interval);
  }, []);

  const containerStyle = { display: "flex", fontFamily: "Inter, Arial, sans-serif", minHeight: "100vh", width: "100vw", backgroundColor: "#f6f7fb" };
  const sidebarStyle = { width: "260px", backgroundColor: "#1e293b", color: "#fff", display: "flex", flexDirection: "column", padding: "20px 10px", position: "fixed", top: 0, left: 0, height: "100vh", overflowY: "auto" };
  const sidebarHeader = { fontSize: "20px", fontWeight: "bold", marginBottom: "30px", color: "#e67300", textAlign: "center" };
  const sidebarNav = { display: "flex", flexDirection: "column", gap: "15px" };
  const sidebarItem = (active) => ({ display: "flex", alignItems: "center", gap: "10px", padding: "10px 15px", borderRadius: "8px", backgroundColor: active ? "#37474f" : "transparent", color: active ? "#fff" : "#ccc", fontWeight: active ? "600" : "500", cursor: "pointer", transition: "all 0.2s ease", textDecoration: "none" });

  const mainContentStyle = { flex: 1, marginLeft: "260px", padding: "0 40px 40px 40px", height: "100vh", overflowY: "auto" };
  const topbarStyle = { display: "flex", justifyContent: "space-between", alignItems: "center", backgroundColor: "#fff", padding: "15px 25px", borderBottom: "1px solid #ddd", position: "sticky", top: 0, zIndex: 10 };
  const topbarRight = { display: "flex", alignItems: "center", gap: "20px", fontSize: "1.1rem", position: "relative" };
  const cardsRowStyle = { display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "20px", marginTop: "30px" };
  const cardColors = [
    "linear-gradient(135deg, #5b3333ff, #000000ff)",
    "linear-gradient(135deg, #285552ff, #000000ff)",
    "linear-gradient(135deg, #7b6e39ff, #000404ff)",
    "linear-gradient(135deg, #205a77ff, #000000ff)",
  ];
  const cardStyle = { color: "#fff", padding: "30px 20px", borderRadius: 14, textAlign: "center", fontWeight: 600, flex: "1 1 220px", minWidth: "220px", transition: "transform 0.3s ease, box-shadow 0.3s ease", boxShadow: "0 8px 20px rgba(0,0,0,0.1)" };
  const cardNumberStyle = { marginTop: 12, fontSize: 32, fontWeight: 800 };
  const reportSection = { marginTop: "40px", backgroundColor: "#fff", borderRadius: "10px", padding: "30px", boxShadow: "0 4px 15px rgba(0,0,0,0.1)" };

  const handleTogglePermission = (role, perm) => { alert(`Toggled ${perm} for ${role} (mock)`); };

  return (
    <div style={containerStyle}>
      {/* Sidebar */}
      <aside style={sidebarStyle}>
        <div style={sidebarHeader}>{appName}</div>
        <div style={sidebarNav}>
          {navItems.map((item) => (
            <Link key={item.name} to={item.path} style={sidebarItem(location.pathname === item.path)}
              onMouseEnter={(e) => e.currentTarget.style.backgroundColor = "#334155"}
              onMouseLeave={(e) => e.currentTarget.style.backgroundColor = location.pathname === item.path ? "#37474f" : "transparent"}>
              {item.icon} {item.name}
            </Link>
          ))}
        </div>
      </aside>

      {/* Main Content */}
      <main style={mainContentStyle}>
        {/* Topbar */}
        <div style={topbarStyle}>
          <h2 style={{ color: "#333" }}>Admin Dashboard</h2>
          <div style={topbarRight}>
            {/* Notification Bell */}
            <div style={{ position: "relative", cursor: "pointer" }} onClick={() => setShowNotifications(!showNotifications)}>
              <FaBell title="Notifications" />
              {notifications.length > 0 && (
                <span style={{ position: "absolute", top: -5, right: -5, background: "red", color: "#fff", borderRadius: "50%", padding: "2px 6px", fontSize: "0.7rem", fontWeight: 700 }}>
                  {notifications.length}
                </span>
              )}
              {showNotifications && (
                <div style={{ position: "absolute", right: 0, top: 28, width: 300, maxHeight: 350, overflowY: "auto", background: "#fff", boxShadow: "0 4px 15px rgba(0,0,0,0.2)", borderRadius: 10, zIndex: 20 }}>
                  {notifications.length === 0 ? (
                    <p style={{ padding: 16, color: "#666" }}>No notifications</p>
                  ) : (
                    notifications.map(n => (
                      <div key={n.id} style={{ padding: "12px 16px", borderBottom: "1px solid #eee" }}>
                        <strong style={{ color: "#333" }}>{n.type}:</strong> {n.message}
                        <div style={{ fontSize: "0.8rem", color: "#999" }}>{n.timestamp}</div>
                      </div>
                    ))
                  )}
                </div>
              )}
            </div>
            <FaUserCircle title="Admin Profile" />
            <FaSignOutAlt title="Logout" style={{ cursor: "pointer" }} />
          </div>
        </div>

        {/* Stats Cards */}
        <div style={cardsRowStyle}>
          {[
            { label: "Total Users", value: users.length },
            { label: "Total Organizations", value: organizations.length },
            { label: "Total Events", value: events.length },
            { label: "Total Volunteers", value: volunteers.length },
          ].map((card, index) => (
            <div key={card.label} style={{ ...cardStyle, background: cardColors[index] }}>
              {card.label}
              <div style={cardNumberStyle}>{card.value}</div>
            </div>
          ))}
        </div>

        {/* Role & Permission Management */}
        <div style={reportSection}>
          <h3>Role & Permission Management</h3>
          <p style={{ color: "#666", fontSize: "0.9rem" }}>Manage roles and permissions for users.</p>
          <div style={{ display: "flex", gap: 20, flexWrap: "wrap", marginTop: 16 }}>
            {["Organization Admin", "Volunteer"].map((role) => (
              <div key={role} style={{ flex: "1 1 220px", padding: 16, borderRadius: 10, background: "#f0f0f0" }}>
                <h4>{role}</h4>
                <div style={{ display: "flex", flexDirection: "column", gap: 12, marginTop: 8 }}>
                  {["Create", "Read", "Update", "Delete"].map((perm) => (
                    <label key={perm} style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <input type="checkbox" onChange={() => handleTogglePermission(role, perm)} />
                      <span style={{ fontSize: "0.9rem" }}>{perm}</span>
                    </label>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Approvals & Verification */}
        <div style={reportSection}>
          <h3>Approvals & Verification</h3>
          <p style={{ color: "#666", fontSize: "0.9rem" }}>Approve or reject Organizations, Events, and Certificates.</p>

          <h4 style={{ marginTop: 16 }}>Pending Organizations</h4>
          <table style={{ width: "100%", borderCollapse: "collapse", marginTop: 8 }}>
            <thead>
              <tr style={{ background: "#f0f0f0" }}>
                <th style={{ padding: 12 }}>Organization Name</th>
                <th style={{ padding: 12 }}>Actions</th>
              </tr>
            </thead>
            <tbody>{/* Real pending organizations render here */}</tbody>
          </table>

          <h4 style={{ marginTop: 16 }}>Pending Events</h4>
          <table style={{ width: "100%", borderCollapse: "collapse", marginTop: 8 }}>
            <thead>
              <tr style={{ background: "#f0f0f0" }}>
                <th style={{ padding: 12 }}>Event Name</th>
                <th style={{ padding: 12 }}>Actions</th>
              </tr>
            </thead>
            <tbody>{/* Real pending events render here */}</tbody>
          </table>

          <h4 style={{ marginTop: 16 }}>Pending Certificates</h4>
          <table style={{ width: "100%", borderCollapse: "collapse", marginTop: 8 }}>
            <thead>
              <tr style={{ background: "#f0f0f0" }}>
                <th style={{ padding: 12 }}>Certificate Name</th>
                <th style={{ padding: 12 }}>Actions</th>
              </tr>
            </thead>
            <tbody>{/* Real pending certificates render here */}</tbody>
          </table>
        </div>
      </main>
    </div>
  );
}

export default AdminDashboard;
