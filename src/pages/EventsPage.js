// ✅ src/pages/EventsPage.js
import React, { useEffect, useState, useRef } from "react";
import axios from "axios";
import { FaSearch, FaSortAmountDown } from "react-icons/fa";

function EventsPage() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingEventId, setEditingEventId] = useState(null); // For editing
  const [searchTerm, setSearchTerm] = useState("");
  const [sortOption, setSortOption] = useState("date");
  const [newEvent, setNewEvent] = useState({
    title: "",
    description: "",
    dateTime: "",
    location: "",
    requiredVolunteers: "",
    organization: "",
    contactEmail: "",
  });
  const [saving, setSaving] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [selectedEvent, setSelectedEvent] = useState(null); // For viewing event details

  // Force scroll to top using requestAnimationFrame twice to ensure DOM repaint
  const forceScrollTop = () => {
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        const root = document.getElementById("root");
        if (root) {
          root.scrollTo({ top: 0, behavior: "smooth" });
        }
      });
    });
  };

  // Role and user ID from localStorage
  const userRole = localStorage.getItem("userRole"); // "organization" or "volunteer"
  const userId = localStorage.getItem("userId");

  const backendURL = "http://192.168.137.5:5000/api/events";

  // Fetch events
  const fetchEvents = () => {
    setLoading(true);
    axios
      .get(backendURL)
      .then((res) => {
        setEvents(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Failed to fetch events:", err);
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  // Handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setNewEvent({ ...newEvent, [name]: value });
  };

  // Save or update event
  const handleSaveEvent = () => {
    if (!newEvent.title || !newEvent.description || !newEvent.dateTime) {
      alert("Please fill in required fields");
      return;
    }

    setSaving(true);

    if (editingEventId) {
      // Update existing event
      axios
        .put(`${backendURL}/${editingEventId}`, newEvent)
        .then(() => {
          setShowModal(false);
          setEditingEventId(null);
          setNewEvent({
            title: "",
            description: "",
            dateTime: "",
            location: "",
            requiredVolunteers: "",
            organization: "",
            contactEmail: "",
          });
          fetchEvents();
          setSuccessMessage("Event updated successfully!");
          setTimeout(() => setSuccessMessage(""), 3000);
          forceScrollTop();
        })
        .catch((err) => {
          console.error("Failed to update event:", err);
        })
        .finally(() => setSaving(false));
    } else {
      // Create new event
      axios
        .post(backendURL, newEvent)
        .then(() => {
          setShowModal(false);
          setNewEvent({
            title: "",
            description: "",
            dateTime: "",
            location: "",
            requiredVolunteers: "",
            organization: "",
            contactEmail: "",
          });
          fetchEvents();
          setSuccessMessage("Event created successfully!");
          setTimeout(() => setSuccessMessage(""), 3000);
          forceScrollTop();
        })
        .catch((err) => {
          console.error("Failed to create event:", err);
        })
        .finally(() => setSaving(false));
    }
  };

  // Edit event (fill modal)
  const handleEditEvent = (event) => {
    setNewEvent({
      title: event.title,
      description: event.description,
      dateTime: event.dateTime,
      location: event.location,
      requiredVolunteers: event.requiredVolunteers,
      organization: event.organization,
      contactEmail: event.contactEmail,
    });
    setEditingEventId(event.id); // Set event id for update
    setShowModal(true);
  };

  // Delete event
  const handleDeleteEvent = async (event) => {
    if (!window.confirm("Are you sure you want to delete this event?")) return;

    try {
      await axios.delete(`${backendURL}/${event.id}`);
      fetchEvents();
      setSuccessMessage("Event deleted successfully!");
      setTimeout(() => setSuccessMessage(""), 3000);
      forceScrollTop();
    } catch (error) {
      console.error("Failed to delete event:", error);
      alert("Failed to delete event. Check console for errors.");
    }
  };

  // Volunteer join event
  const handleJoinEvent = async (eventId) => {
    try {
      await axios.post(`${backendURL}/${eventId}/join`, { volunteerId: userId });
      alert("You have joined this event!");
    } catch (error) {
      console.error("Error joining event:", error);
      alert("Failed to join event. Try again later.");
    }
  };

  // Filter and sort
  const filteredEvents = events
    .filter((event) =>
      event.title.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .sort((a, b) => {
      if (sortOption === "name") return a.title.localeCompare(b.title);
      if (sortOption === "date") return new Date(a.dateTime) - new Date(b.dateTime);
      return 0;
    });

  if (loading) return <p>Loading events...</p>;

  return (
    <div
      style={{
        background: "linear-gradient(135deg, #eef2f3, #d9e4ec)",
        width: "100vw",
        minHeight: "100vh",
        overflowY: "auto",
        fontFamily: "Inter, sans-serif",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        padding: "40px",
      }}
    >
      <div style={{ width: "100%", maxWidth: 1200 }}>
        <h1
          style={{
            textAlign: "left",
            marginBottom: "20px",
            fontSize: "2.2rem",
            color: "#110404ff",
            fontWeight: "bold",
          }}
        >
          Events
        </h1>

        {/* Success message */}
        {successMessage && (
          <p
            style={{
              color: "#155724",
              backgroundColor: "#d4edda",
              padding: "10px 15px",
              borderRadius: "8px",
              marginBottom: "15px",
              textAlign: "center",
              fontWeight: "600",
            }}
          >
            {successMessage}
          </p>
        )}

        {/* Toolbar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            background: "#fff",
            padding: "12px 25px",
            borderRadius: "30px",
            boxShadow: "0 2px 10px rgba(0,0,0,0.15)",
            marginBottom: "30px",
            flexWrap: "wrap",
            gap: "10px",
          }}
        >
          {/* Search */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              flex: "1",
              minWidth: "250px",
            }}
          >
            <label
              htmlFor="search"
              style={{ fontWeight: "600", color: "#333", fontSize: "0.85rem" }}
            >
              Search:
            </label>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                background: "#f9f9f9",
                borderRadius: "20px",
                padding: "4px 10px",
                flex: "1",
                boxShadow: "inset 0 2px 4px rgba(0,0,0,0.1)",
              }}
            >
              <FaSearch color="#666" style={{ marginRight: 6, fontSize: "0.9rem" }} />
              <input
                id="search"
                type="text"
                placeholder="Search event..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                style={{
                  border: "none",
                  outline: "none",
                  background: "transparent",
                  fontSize: "0.85rem",
                  color: "black",
                  width: "100%",
                }}
              />
            </div>
          </div>

          {/* Sort */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              minWidth: "250px",
            }}
          >
            <FaSortAmountDown color="#333" size={16} />
            <select
              value={sortOption}
              onChange={(e) => setSortOption(e.target.value)}
              style={{
                padding: "6px 14px",
                borderRadius: "20px",
                border: "1px solid #ddd",
                fontSize: "0.85rem",
                color: "#000",
                background: "#f9f9f9",
                boxShadow: "inset 0 2px 4px rgba(0,0,0,0.1)",
              }}
            >
              <option value="date">Sort by Date</option>
              <option value="name">Sort by Name</option>
            </select>
          </div>

          {/* Create Event Button */}
          {userRole === "organization" && (
            <button
              onClick={() => setShowModal(true)}
              style={{
                background: "linear-gradient(135deg, #4ECDC4, #556270)",
                color: "#fff",
                border: "none",
                padding: "12px 28px",
                fontSize: "1rem",
                fontWeight: "700",
                borderRadius: "20px",
                cursor: "pointer",
                boxShadow: "0 6px 15px rgba(0, 0, 0, 0.28)",
              }}
            >
              + Create Event
            </button>
          )}
        </div>

        {/* Event List */}
        {filteredEvents.length === 0 ? (
          <p style={{ color: "#555", textAlign: "center", marginTop: "40px" }}>
            No events available.
          </p>
        ) : (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(2, 1fr)",
              gap: "20px",
              width: "100%",
            }}
          >
            {filteredEvents.map((event, index) => (
              <div
                key={event.id ?? index}
                onClick={() => setSelectedEvent(event)}
                style={{
                  background: "#fff",
                  padding: "16px 20px",
                  borderRadius: "12px",
                  boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
                  position: "relative",
                  cursor: "pointer",
                  transition: "all 0.3s ease",
                  border: "1px solid #e0e0e0",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.boxShadow = "0 4px 16px rgba(0,0,0,0.15)";
                  e.currentTarget.style.transform = "translateY(-2px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.boxShadow = "0 2px 8px rgba(0,0,0,0.1)";
                  e.currentTarget.style.transform = "translateY(0)";
                }}
              >
                <h3 style={{ color: "#333", marginTop: 0, marginBottom: 0, fontSize: "1.1rem" }}>
                  {event.title}
                </h3>
                <p style={{ color: "#999", fontSize: "0.8rem", margin: "6px 0 0 0" }}>
                  Click to view details →
                </p>
              </div>
            ))}
          </div>
        )}

        {/* Create/Edit Modal */}
        {showModal && userRole === "organization" && (
          <div
            style={{
              position: "fixed",
              top: 0,
              left: 0,
              width: "100vw",
              height: "100vh",
              backgroundColor: "rgba(0,0,0,0.5)",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              zIndex: 1000,
              padding: "20px",
            }}
          >
            <div
              style={{
                background: "#fff",
                padding: "30px",
                borderRadius: "15px",
                width: "400px",
                maxWidth: "100%",
                maxHeight: "90vh",
                overflowY: "auto",
                boxShadow: "0 6px 20px rgba(0,0,0,0.3)",
              }}
            >
              <h2 style={{ marginBottom: "20px", color: "#111" }}>
                {editingEventId ? "Edit Event" : "Create New Event"}
              </h2>

              {[
                { label: "Event Title", name: "title", type: "text" },
                { label: "Description", name: "description", type: "textarea" },
                { label: "Date & Time", name: "dateTime", type: "datetime-local" },
                { label: "Location", name: "location", type: "text" },
                { label: "Required Volunteers", name: "requiredVolunteers", type: "number" },
                { label: "Organization", name: "organization", type: "text" },
                { label: "Contact Email", name: "contactEmail", type: "email" },
              ].map((field, idx) => (
                <div key={idx} style={{ marginBottom: "15px" }}>
                  <label style={{ display: "block", marginBottom: "5px", fontWeight: "600" }}>
                    {field.label}
                  </label>
                  {field.type === "textarea" ? (
                    <textarea
                      name={field.name}
                      value={newEvent[field.name]}
                      onChange={handleChange}
                      style={{
                        width: "100%",
                        padding: "8px 12px",
                        borderRadius: "8px",
                        border: "1px solid #ccc",
                        color: "black",
                        background: "#fff",
                        minHeight: "60px",
                      }}
                    />
                  ) : (
                    <input
                      type={field.type}
                      name={field.name}
                      value={newEvent[field.name]}
                      onChange={handleChange}
                      style={{
                        width: "100%",
                        padding: "8px 12px",
                        borderRadius: "8px",
                        border: "1px solid #ccc",
                        color: "black",
                        background: "#fff",
                      }}
                    />
                  )}
                </div>
              ))}

              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <button
                  onClick={() => {
                    setShowModal(false);
                    setEditingEventId(null);
                  }}
                  style={{
                    padding: "10px 20px",
                    borderRadius: "8px",
                    border: "none",
                    background: "#aaa",
                    color: "#fff",
                    cursor: "pointer",
                  }}
                  disabled={saving}
                >
                  Cancel
                </button>
                <button
                  onClick={handleSaveEvent}
                  style={{
                    padding: "10px 20px",
                    borderRadius: "8px",
                    border: "none",
                    background: "#4ECDC4",
                    color: "#fff",
                    cursor: "pointer",
                  }}
                  disabled={saving}
                >
                  {saving ? "Saving..." : editingEventId ? "Update" : "Save"}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Event Detail Modal */}
        {selectedEvent && (
          <div
            style={{
              position: "fixed",
              top: 0,
              left: 0,
              width: "100vw",
              height: "100vh",
              backgroundColor: "rgba(0,0,0,0.5)",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              zIndex: 999,
              padding: "20px",
            }}
            onClick={() => setSelectedEvent(null)}
          >
            <div
              style={{
                background: "#fff",
                padding: "40px",
                borderRadius: "15px",
                width: "500px",
                maxWidth: "100%",
                maxHeight: "90vh",
                overflowY: "auto",
                boxShadow: "0 8px 32px rgba(0,0,0,0.3)",
              }}
              onClick={(e) => e.stopPropagation()}
            >
              <h2 style={{ marginTop: 0, marginBottom: 20, color: "#111", fontSize: "1.6rem" }}>
                {selectedEvent.title}
              </h2>

              <div style={{ marginBottom: 20 }}>
                <p style={{ color: "#666", fontSize: "0.9rem", margin: "12px 0" }}>
                  <strong>📝 Description:</strong>
                </p>
                <p style={{ color: "#555", fontSize: "0.95rem", margin: "8px 0 16px 0" }}>
                  {selectedEvent.description}
                </p>
              </div>

              <div style={{ borderTop: "1px solid #eee", paddingTop: 16, marginBottom: 20 }}>
                <p style={{ color: "#666", fontSize: "0.9rem", margin: "12px 0" }}>
                  <strong>📅 Date & Time:</strong>
                </p>
                <p style={{ color: "#555", fontSize: "0.95rem", margin: "8px 0 16px 0" }}>
                  {selectedEvent.dateTime}
                </p>

                <p style={{ color: "#666", fontSize: "0.9rem", margin: "12px 0" }}>
                  <strong>📍 Location:</strong>
                </p>
                <p style={{ color: "#555", fontSize: "0.95rem", margin: "8px 0 16px 0" }}>
                  {selectedEvent.location}
                </p>

                <p style={{ color: "#666", fontSize: "0.9rem", margin: "12px 0" }}>
                  <strong>👥 Required Volunteers:</strong>
                </p>
                <p style={{ color: "#555", fontSize: "0.95rem", margin: "8px 0 16px 0" }}>
                  {selectedEvent.requiredVolunteers || "N/A"}
                </p>

                <p style={{ color: "#666", fontSize: "0.9rem", margin: "12px 0" }}>
                  <strong>🏢 Organization:</strong>
                </p>
                <p style={{ color: "#555", fontSize: "0.95rem", margin: "8px 0 16px 0" }}>
                  {selectedEvent.organization || "N/A"}
                </p>

                <p style={{ color: "#666", fontSize: "0.9rem", margin: "12px 0" }}>
                  <strong>📧 Contact Email:</strong>
                </p>
                <p style={{ color: "#555", fontSize: "0.95rem", margin: "8px 0 16px 0" }}>
                  {selectedEvent.contactEmail || "N/A"}
                </p>
              </div>

              <div style={{ display: "flex", gap: 12, justifyContent: "flex-end" }}>
                {(userRole === "volunteer" || userRole === "user") && (
                  <>
                    <button
                      onClick={() => setSelectedEvent(null)}
                      style={{
                        padding: "10px 20px",
                        borderRadius: "8px",
                        border: "1px solid #ddd",
                        background: "#f5f5f5",
                        color: "#333",
                        cursor: "pointer",
                        fontWeight: "600",
                      }}
                    >
                      Close
                    </button>
                    <button
                      onClick={() => {
                        handleJoinEvent(selectedEvent.id);
                        setSelectedEvent(null);
                      }}
                      style={{
                        padding: "10px 20px",
                        borderRadius: "8px",
                        border: "none",
                        background: "linear-gradient(135deg, #6a11cb, #2575fc)",
                        color: "#fff",
                        cursor: "pointer",
                        fontWeight: "600",
                      }}
                    >
                      Register Now
                    </button>
                  </>
                )}

                {userRole === "organization" && (
                  <>
                    <button
                      onClick={() => setSelectedEvent(null)}
                      style={{
                        padding: "10px 20px",
                        borderRadius: "8px",
                        border: "1px solid #ddd",
                        background: "#f5f5f5",
                        color: "#333",
                        cursor: "pointer",
                        fontWeight: "600",
                      }}
                    >
                      Close
                    </button>
                    <button
                      onClick={() => {
                        handleEditEvent(selectedEvent);
                        setSelectedEvent(null);
                      }}
                      style={{
                        padding: "10px 20px",
                        borderRadius: "8px",
                        border: "none",
                        background: "#ffc107",
                        color: "#000",
                        cursor: "pointer",
                        fontWeight: "600",
                      }}
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => {
                        handleDeleteEvent(selectedEvent);
                        setSelectedEvent(null);
                      }}
                      style={{
                        padding: "10px 20px",
                        borderRadius: "8px",
                        border: "none",
                        background: "#dc3545",
                        color: "#fff",
                        cursor: "pointer",
                        fontWeight: "600",
                      }}
                    >
                      Delete
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default EventsPage;
