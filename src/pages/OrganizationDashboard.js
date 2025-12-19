import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  FaBell,
  FaUserCircle,
  FaSignOutAlt,
  FaCog,
  FaEnvelope,
} from "react-icons/fa";

function OrganizationDashboard() {
  const [events, setEvents] = useState([]);
  const [volunteers, setVolunteers] = useState([]);

  const orgName = "Volunteer Coordination App";

  const navItems = [
    { name: "Dashboard", path: "/organization" },
    { name: "Events", path: "/myevents" },
    { name: "Volunteers", path: "/volunteers" },
    { name: "Reports", path: "/reports" },
    { name: "Certificates", path: "/certificates" },
    { name: "Messages", path: "/messages" },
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
    justifyContent: "space-between",
  };

  const headerStyle = {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "15px 40px",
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
    gap: "25px",
  };

  const navItemStyle = {
    fontWeight: 500,
    cursor: "pointer",
    color: "#222",
    transition: "color 0.2s ease",
    textDecoration: 'none'
  };

  const activeNavItemStyle = {
    ...navItemStyle,
    color: "#e67300",
    fontWeight: 700,
    textDecoration: 'underline'
  };

  const rightIconsStyle = {
    display: "flex",
    alignItems: "center",
    gap: "20px",
  };

  const iconStyle = {
    fontSize: "1.4rem",
    color: "#444",
    cursor: "pointer",
  };

  const bannerStyle = {
    width: "100%",
    height: "400px",
    backgroundImage: `url(${process.env.PUBLIC_URL}/orgdashboard.jpg)`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    display: "flex",
    alignItems: "flex-end",
    justifyContent: "flex-start",
    padding: "40px 60px",
    marginTop: "10px",
    borderRadius: "8px",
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
    "linear-gradient(135deg, #881616ff, #cd2929ff)",
    "linear-gradient(135deg, #0e5853ff, #208675ff)",
    "linear-gradient(135deg, #112a5fff, #291984ff)",
    "linear-gradient(135deg, #4b0d2aff, #6a234aff)",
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
      "Volunteer Coordination App helps organizations create, manage, and track volunteer events effortlessly. It connects organizations with passionate volunteers to make community service smooth and impactful!"
    );
  };

  return (
    <div style={containerStyle}>
      {/* Header */}
      <header style={headerStyle}>
        <div style={{ fontWeight: "bold", fontSize: 22, color: "#e67300" }}>
          {orgName}
        </div>
        <nav>
          <ul style={navListStyle}>
            {navItems.map((item) => (
              <li key={item.name}>
                <Link
                  to={item.path}
                  style={item.name === "Dashboard" ? activeNavItemStyle : navItemStyle}
                  onMouseEnter={(e) => {
                    if (item.name !== "Dashboard") e.currentTarget.style.color = "#e67300";
                  }}
                  onMouseLeave={(e) => {
                    if (item.name !== "Dashboard") e.currentTarget.style.color = "#222";
                  }}
                >
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Right side icons */}
        <div style={rightIconsStyle}>
          <FaBell style={iconStyle} title="Notifications" />
          <FaUserCircle style={iconStyle} title="Profile" />
        </div>
      </header>

      {/* Banner */}
      <div style={bannerStyle}>
        <span style={bannerTextStyle}>Organization Dashboard</span>
      </div>

      {/* Colorful Cards */}
      <footer style={cardsRowStyle}>
        {[
          { label: "Upcoming Events", value: events.length },
          {
            label: "Pending Volunteers",
            value: volunteers.filter((v) => v.status === "Pending").length,
          },
          { label: "Total Volunteers", value: volunteers.length },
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
          The <strong>Volunteer Coordination App</strong> is a digital platform
          designed to simplify how organizations manage volunteers and community
          events. From creating new events to tracking volunteer participation,
          everything can be done seamlessly in one place. Our mission is to
          empower communities and make volunteering efficient, transparent, and
          impactful.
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

export default OrganizationDashboard;
