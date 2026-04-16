// src/pages/VolunteerDashboard.js
import React, { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom"; // ✅ for navigation
import { FaUserCircle, FaBell, FaComments, FaMapMarkerAlt } from "react-icons/fa"; // Icons

function VolunteerDashboard() {
  const [eventsJoined, setEventsJoined] = useState(0);
  const [hoursVolunteered, setHoursVolunteered] = useState(0);
  const [certificates, setCertificates] = useState(0);
  const [loading, setLoading] = useState(true);

  const volunteerName = "Volunteer Dashboard";

  // Fetch volunteer data from API
  useEffect(() => {
    const fetchVolunteerData = async () => {
      setLoading(true);
      const token = localStorage.getItem("token");
      
      if (!token) {
        setLoading(false);
        return;
      }

      try {
        const res = await axios.get(
          "http://192.168.137.39:5000/api/events/my-events",
          { headers: { Authorization: `Bearer ${token}` } }
        );
        
        const events = res.data || [];
        
        // Calculate approved events
        const approvedCount = events.filter((e) => e.status === "approved").length;
        setEventsJoined(approvedCount);
        
        // Calculate hours volunteered (approved events * 3 hours placeholder)
        setHoursVolunteered(approvedCount * 3);
        
        // Calculate certificates (count of approved events)
        setCertificates(approvedCount);
      } catch (err) {
        console.error("Failed to fetch volunteer data:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchVolunteerData();
  }, []);

  // Nav items with Dashboard highlighted
  const navItems = [
    { name: "Dashboard", path: "/VolunteerDashboard" },
    { name: "Browse Events", path: "/myevents" },
    { name: "My Participations", path: "/participation" },
    { name: "Reports", path: "/reports" },
    { name: "Certificates", path: "/certificates" },
    { name: "Chat", path: "/chat" },
    { name: "Nearby", path: "/nearby" }
  ];

  // Styles
  const containerStyle = {
    fontFamily: "Inter, Arial, sans-serif",
    backgroundColor: "#f6f7fb",
    color: "#222",
    minHeight: "100vh",
    width: "100vw",
    display: "flex",
    flexDirection: "column",
  };

  const headerStyle = {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "20px 40px",
    backgroundColor: "#fff",
    boxShadow: "0 2px 4px rgba(0,0,0,0.05)",
    position: "sticky",
    top: 0,
    zIndex: 100,
  };

  const navListStyle = {
    display: "flex",
    listStyle: "none",
    margin: 0,
    padding: 0,
    gap: "30px",
  };

  const navLinkStyle = {
    fontWeight: "500",
    color: "#222",
    textDecoration: "none",
    transition: "color 0.3s ease, transform 0.2s ease",
    display: "flex",
    alignItems: "center",
  };

  const bannerStyle = {
    width: "100%",
    height: "600px",
    backgroundImage: `url(${process.env.PUBLIC_URL}/light.png)`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    display: "flex",
    alignItems: "flex-end",
    justifyContent: "flex-start",
    padding: "40px 60px",
    marginTop: "180px",
    borderRadius: "8px",
    opacity: 0.8,
    boxShadow: "0 8px 30px rgba(2,6,23,0.08)",
  };

  const bannerTextStyle = {
    fontSize: "3.5rem",
    fontWeight: "bold",
    color: "#fff",
    textShadow: "2px 2px 6px rgba(0,0,0,0.6)",
  };

  // Cards
  const cardsRowStyle = {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "stretch",
    flexWrap: "nowrap",
    gap: "20px",
    width: "100%",
    overflowX: "auto",
    padding: "20px 40px",
    background: "#fff",
    boxShadow: "0 -4px 10px rgba(0,0,0,0.05)",
  };

  const cardColors = [
    "linear-gradient(135deg, #5b3333ff, #000000ff)",
    "linear-gradient(135deg, #285552ff, #000000ff)",
    "linear-gradient(135deg, #7b6e39ff, #000404ff)",
    "linear-gradient(135deg, #205a77ff, #000000ff)",
  ];

  const cardStyle = {
    color: "#fff",
    padding: "30px 20px",
    borderRadius: 14,
    textAlign: "center",
    fontWeight: 600,
    flex: "1 1 220px",
    minWidth: "220px",
    transition: "transform 0.3s ease, box-shadow 0.3s ease",
  };

  const cardNumberStyle = {
    marginTop: 12,
    fontSize: 32,
    fontWeight: 800,
    color: "#fff",
  };

  // About Section
  const aboutSectionStyle = {
    backgroundColor: "#fff",
    padding: "40px 60px",
    marginTop: "20px",
    textAlign: "center",
    borderTop: "2px solid #eee",
  };

  const aboutTextStyle = {
    fontSize: "1.2rem",
    lineHeight: "1.8rem",
    color: "#444",
    maxWidth: "800px",
    margin: "0 auto 20px auto",
  };

  const aboutButtonStyle = {
    background: "linear-gradient(135deg, #4ECDC4, #556270)",
    color: "#fff",
    border: "none",
    padding: "12px 28px",
    borderRadius: "25px",
    fontSize: "1rem",
    cursor: "pointer",
    fontWeight: "bold",
    transition: "transform 0.3s ease, box-shadow 0.3s ease",
  };

  const handleAboutClick = () => {
    alert(
      "This Volunteer Dashboard allows you to track your events, hours volunteered, and certificates earned. Stay engaged and make an impact!"
    );
  };

  return (
    <div style={containerStyle}>
      {/* Header */}
      <header style={headerStyle}>
        <div style={{ fontWeight: "bold", fontSize: 24, color: "#e67300" }}>
          {volunteerName}
        </div>

        {/* Center Nav with Links */}
        <nav>
          <ul style={navListStyle}>
            {navItems.map((item) => (
              <li key={item.name} style={{ display: "flex", alignItems: "center" }}>
                {item.icon && <span style={{ marginRight: 6 }}>{item.icon}</span>}
                <Link
                  to={item.path}
                  style={{
                    ...navLinkStyle,
                    color: item.name === "Dashboard" ? "#e67300" : "#222", // highlight Dashboard
                    fontWeight: item.name === "Dashboard" ? "700" : "500",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = "#e67300";
                    e.currentTarget.style.transform = "scale(1.1)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = item.name === "Dashboard" ? "#e67300" : "#222";
                    e.currentTarget.style.transform = "scale(1)";
                  }}
                >
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Profile & Notifications */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "20px",
            cursor: "pointer",
            color: "#444",
            fontWeight: 500,
          }}
        >
          <FaBell size={22} color="#e67300" title="Notifications" />
          <FaUserCircle size={28} color="#e67300" />
          <span>Profile</span>
        </div>
      </header>

      {/* Banner */}
      <div style={bannerStyle}>
        <span style={bannerTextStyle}>Volunteer Dashboard</span>
      </div>

      {/* Colorful Cards */}
      <footer style={cardsRowStyle}>
        {[
          { label: "Events Joined", value: eventsJoined },
          { label: "Hours Volunteered", value: hoursVolunteered },
          { label: "Certificates", value: certificates },
          { label: "Reports", value: 0 },
        ].map((card, index) => (
          <div
            key={card.label}
            style={{
              ...cardStyle,
              background: cardColors[index],
              boxShadow: "0 8px 20px rgba(0,0,0,0.1)",
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.transform = "translateY(-8px)")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.transform = "translateY(0)")
            }
          >
            {card.label}
            <div style={cardNumberStyle}>{card.value}</div>
          </div>
        ))}
      </footer>

      {/* About Section */}
      <div style={aboutSectionStyle}>
        <h2 style={{ color: "#333", marginBottom: "15px" }}>About Our App</h2>
        <p style={aboutTextStyle}>
          The <strong>Volunteer Coordination App</strong> is designed to connect 
          organizations with passionate volunteers. It allows volunteers to easily 
          discover, join, and track community events while monitoring their 
          participation, hours contributed, and earned certificates. 
          Organizations can seamlessly manage events, track volunteer engagement,
           and foster meaningful community impact — all in one platform.
        </p>
        <button
          style={aboutButtonStyle}
          onMouseEnter={(e) =>
            (e.currentTarget.style.transform = "scale(1.05)")
          }
          onMouseLeave={(e) =>
            (e.currentTarget.style.transform = "scale(1.0)")
          }
          onClick={handleAboutClick}
        >
          About Us
        </button>
      </div>
    </div>
  );
}

export default VolunteerDashboard;
