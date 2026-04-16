import React, { useEffect, useState } from "react";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./MyParticipations.css"; // styles for this page

function MyParticipations() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState({});
  const [showDetails, setShowDetails] = useState({});
  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetch = async () => {
      setLoading(true);
      try {
        const res = await axios.get(
          "http://192.168.137.39:5000/api/events/my-events",
          { headers: { Authorization: `Bearer ${token}` } }
        );
        setEvents(res.data || []);
      } catch (err) {
        console.error("Failed to load participations", err);
        toast.error("Unable to fetch your events. Please try again later.");
      } finally {
        setLoading(false);
      }
    };
    if (token) fetch();
  }, [token]);

  const leaveEvent = async (eventId) => {
    if (!window.confirm("Leave this event?")) return;
    setActionLoading((s) => ({ ...s, [eventId]: true }));
    try {
      await axios.delete(
        `http://192.168.137.39:5000/api/events/${eventId}/leave`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      toast.success("You have left the event.");
      // refresh list
      const res = await axios.get(
        "http://192.168.137.39:5000/api/events/my-events",
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setEvents(res.data || []);
    } catch (err) {
      console.error("Leave failed", err);
      toast.error("Failed to leave event. Try again later.");
    } finally {
      setActionLoading((s) => ({ ...s, [eventId]: false }));
    }
  };

  // remove rejected event from list
  const deleteEvent = (eventId) => {
    if (!window.confirm("Remove this rejected event from your list?")) return;
    setEvents((prev) => prev.filter((e) => (e.eventId || e.id) !== eventId));
    toast.success("Event removed from your list.");
  };

  const formatDate = (dt) => {
    try {
      const d = new Date(dt);
      return d.toLocaleString("en-US", {
        dateStyle: "medium",
        timeStyle: "short",
      });
    } catch {
      return dt;
    }
  };

  const toggleDetails = (id) => {
    setShowDetails((s) => ({ ...s, [id]: !s[id] }));
  };

  return (
    <div className="mp-container">
      <ToastContainer position="top-right" autoClose={3000} />
      <h1 className="mp-heading">My Participations</h1>

      {loading ? (
        <div className="mp-loading">Loading your events...</div>
      ) : events.length === 0 ? (
        <div className="mp-empty">No events joined.</div>
      ) : (
        <div className="mp-grid">
          {events.map((e) => {
            const idKey = e.eventId || e.id;
            const expanded = !!showDetails[idKey];
            return (
              <div key={idKey} className="mp-card">
                <h3 className="mp-title">
                  {e.title || e.name || "Untitled Event"}
                </h3>
                <div className={`mp-badge ${e.status || "pending"}`}> 
                  {e.status || "Pending"}
                </div>
                <p className="mp-date">{formatDate(e.dateTime)}</p>

                {/* Toggle Details Button */}
                <button
                  className="mp-toggle"
                  onClick={() => toggleDetails(idKey)}
                >
                  {expanded ? "Hide Details" : "Show Details"}
                </button>

                {/* Expandable Details Section */}
                <div className={`mp-details ${expanded ? "open" : ""}`}>
                  {e.description && (
                    <p className="mp-extra">
                      <strong>Description:</strong> {e.description}
                    </p>
                  )}
                  {e.location && (
                    <p className="mp-extra">
                      <strong>Location:</strong> {e.location}
                    </p>
                  )}
                  {e.organizer && (
                    <p className="mp-extra">
                      <strong>Organizer:</strong> {e.organizer}
                    </p>
                  )}
                  {e.contactEmail && (
                    <p className="mp-extra">
                      <strong>Contact:</strong> {e.contactEmail}
                    </p>
                  )}
                </div>

                {e.status === "approved" && (
                  <button
                    className="mp-button leave"
                    disabled={actionLoading[idKey]}
                    onClick={() => leaveEvent(idKey)}
                  >
                    {actionLoading[idKey]
                      ? "Leaving..."
                      : "Leave Event"}
                  </button>
                )}
                {e.status === "rejected" && (
                  <button
                    className="mp-button delete"
                    onClick={() => deleteEvent(idKey)}
                  >
                    Delete
                  </button>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default MyParticipations;