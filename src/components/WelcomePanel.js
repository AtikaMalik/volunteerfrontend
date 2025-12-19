// src/components/WelcomePanel.js
import React from "react";

function WelcomePanel({ orgName = "Organization App", upcomingEvents = 0, pendingVolunteers = 0, onCreateEvent }) {
  const orgInitials = orgName
    ? orgName.split(" ").map(w => w[0]).slice(0, 2).join("")
    : "";

  return (
    <div style={panelContainer}>
      <div style={avatar}>{orgInitials}</div>
      <div style={textContainer}>
        <div style={greeting}>Welcome, {orgName}!</div>
        <div style={subText}>
          You have {upcomingEvents} upcoming event{upcomingEvents !== 1 ? "s" : ""} and{" "}
          {pendingVolunteers} volunteer{pendingVolunteers !== 1 ? "s" : ""} pending approval.
        </div>
        <button style={createButton} onClick={onCreateEvent}>
          + Create New Event
        </button>
      </div>
    </div>
  );
}

const panelContainer = {
  display: "flex",
  alignItems: "center",
  background: "#fff",
  borderRadius: 12,
  padding: 24,
  boxShadow: "0 6px 18px rgba(0,0,0,0.08)",
  marginBottom: 24,
  gap: 20,
};

const avatar = {
  width: 60,
  height: 60,
  borderRadius: "50%",
  backgroundColor: "#2F2F2F",
  color: "#fff",
  fontWeight: 700,
  fontSize: 22,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
};

const textContainer = {
  display: "flex",
  flexDirection: "column",
  gap: 6,
};

const greeting = {
  fontSize: 24,
  fontWeight: 700,
  color: "#222",
};

const subText = {
  fontSize: 14,
  color: "#666",
};

const createButton = {
  marginTop: 12,
  padding: "8px 16px",
  backgroundColor: "#4A90E2",
  color: "#fff",
  border: "none",
  borderRadius: 8,
  fontWeight: 600,
  cursor: "pointer",
};

export default WelcomePanel;
