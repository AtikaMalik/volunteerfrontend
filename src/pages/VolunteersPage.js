import React, { useState, useEffect } from "react";
import axios from "axios";
import { FaCheckCircle, FaTimesCircle } from "react-icons/fa";

function VolunteersPage() {
  const [volunteers, setVolunteers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const backendURL = "http://192.168.137.39:5000/api/events/organization/volunteers";
  
  const fetchVolunteers = async () => {
    setLoading(true);
    setError("");

    const token = localStorage.getItem("token");

    try {
      const res = await axios.get(backendURL, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setVolunteers(res.data || []);
    } catch (err) {
      console.error("Failed to load volunteers:", err);
      setError("Unable to fetch volunteers. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchVolunteers();
  }, []);

  // update single volunteer status and optionally refresh list
  const updateStatus = async (id, status) => {
    const token = localStorage.getItem("token");
    try {
      await axios.put(`${backendURL}/${id}`, { status }, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      // optimistically update entry
      setVolunteers((prev) =>
        prev.map((v) => (v.id === id ? { ...v, status } : v))
      );
    } catch (err) {
      console.error("Failed to update status", err);
      alert("Could not update status. Please try again.");
    }
  };

  // wrapper that updates status then refreshes list
  const handleStatusChange = async (id, status) => {
    await updateStatus(id, status);
    // re-fetch to get any backend side-effects
    fetchVolunteers();
  };

  // optionally remove volunteer from frontend list (backend deletion is optional)
  const handleDeleteVolunteer = async (id) => {
    if (!window.confirm("Remove this rejected volunteer from the list?")) return;
    try {
      // optional backend call - uncomment when endpoint available
      // const token = localStorage.getItem("token");
      // await axios.delete(`${backendURL}/${id}`, { headers: { Authorization: `Bearer ${token}` } });
    } catch (err) {
      console.error("Failed to delete volunteer on backend", err);
    }
    setVolunteers((prev) => prev.filter((v) => v.id !== id));
  };

  const statusStyle = (status) => {
    switch (status) {
      case "approved":
        return { color: "#28a745", display: "flex", alignItems: "center", gap: "4px" };
      case "pending":
        return { color: "#ffc107", display: "flex", alignItems: "center", gap: "4px" };
      case "rejected":
        return { color: "#dc3545", display: "flex", alignItems: "center", gap: "4px" };
      default:
        return {};
    }
  };

  return (
    <div
      style={{
        padding: "40px",
        fontFamily: "Inter, sans-serif",
        background: "#f6f7fb",
        minHeight: "100vh",
        width: "100vw",
        overflowX: "auto",
      }}
    >
      <h1
        style={{
          color: "#e67300",
          fontSize: "2.4rem",
          fontWeight: 700,
          marginBottom: "24px",
        }}
      >
        Registered Volunteers
      </h1>

      {loading ? (
        <p>Loading volunteers...</p>
      ) : error ? (
        <p style={{ color: "red" }}>{error}</p>
      ) : (
        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
            background: "#fff",
            minWidth: "1400px",
            margin: "0 auto",
          }}
        >
          <thead style={{ position: 'sticky', top: 0, background: '#fff', zIndex: 10 }}>
            <tr>
              {['#','Name','Email','Phone','Skills','Motivation','Experience','Event','Rejection Reason','Status','Actions'].map((h) => (
                <th
                  key={h}
                  style={{
                    padding: '12px 16px',
                    borderBottom: '2px solid #e0e0e0',
                    textAlign: 'left',
                    fontWeight: 600,
                    fontSize: '0.95rem',
                    whiteSpace: 'nowrap',
                    backgroundColor: '#f9f9f9',
                  }}
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {volunteers.map((v, idx) => (
              <tr
                key={v.id}
                style={{
                  borderBottom: '1px solid #f0f0f0',
                  transition: 'background-color 0.2s',
                  backgroundColor: v.status === 'rejected' ? '#f0f0f0' : 'transparent',
                  color: v.status === 'rejected' ? '#6c757d' : 'inherit',
                }}
                onMouseEnter={(e) => {
                  if (v.status !== 'rejected') e.currentTarget.style.backgroundColor = '#f5f5f5';
                }}
                onMouseLeave={(e) => {
                  if (v.status !== 'rejected') e.currentTarget.style.backgroundColor = 'transparent';
                }}
              >
                <td style={{ padding: '12px 16px', fontSize: '0.9rem' }}>{idx + 1}</td>
                <td style={{ padding: '12px 16px', fontWeight: 500, whiteSpace: 'nowrap' }}>{v.User?.name || 'N/A'}</td>
                <td style={{ padding: '12px 16px', fontSize: '0.9rem', whiteSpace: 'nowrap' }}>{v.User?.email || 'N/A'}</td>
                <td style={{ padding: '12px 16px', fontSize: '0.9rem', whiteSpace: 'nowrap' }}>{v.phone || 'N/A'}</td>
                <td style={{ padding: '12px 16px', fontSize: '0.9rem', maxWidth: '150px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }} title={v.skills}>{v.skills || 'N/A'}</td>
                <td style={{ padding: '12px 16px', fontSize: '0.9rem', maxWidth: '200px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }} title={v.motivation}>{v.motivation || 'N/A'}</td>
                <td style={{ padding: '12px 16px', fontSize: '0.9rem', maxWidth: '150px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }} title={v.experience}>{v.experience || 'N/A'}</td>
                <td style={{ padding: '12px 16px', fontSize: '0.9rem', whiteSpace: 'nowrap' }}>{v.Event?.title || 'N/A'}</td>  
                <td style={{ padding: '12px 16px', fontSize: '0.9rem', whiteSpace: 'nowrap', maxWidth:'180px', overflow:'hidden', textOverflow:'ellipsis' }} title={v.rejectionReason || ''}>{v.rejectionReason || '-'}</td>
                <td style={{ padding: '12px 16px' }}>
                  <span
                    style={statusStyle(v.status)}
                    title={
                      v.status === 'rejected' && v.rejectionDate
                        ? `Volunteer request was rejected on ${new Date(v.rejectionDate).toLocaleDateString()}`
                        : ''
                    }
                  >
                    {v.status === 'approved' && <FaCheckCircle />}
                    {v.status === 'rejected' && <FaTimesCircle />}
                    {v.status.charAt(0).toUpperCase() + v.status.slice(1)}
                  </span>
                </td>
                <td style={{ padding: '12px 16px', display: 'flex', gap: '8px', whiteSpace: 'nowrap' }}>
                  {v.status === 'pending' ? (
                    <>
                      <button
                        onClick={() => handleStatusChange(v.id, 'approved')}
                        style={{
                          padding: '6px 12px',
                          background: '#28a745',
                          color: '#fff',
                          border: 'none',
                          borderRadius: '6px',
                          cursor: 'pointer',
                          fontSize: '0.85rem',
                          fontWeight: 500,
                          transition: 'background-color 0.2s',
                        }}
                        onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#218838'}
                        onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#28a745'}
                      >
                        Approve
                      </button>
                      <button
                        onClick={() => handleStatusChange(v.id, 'rejected')}
                        style={{
                          padding: '6px 12px',
                          background: '#dc3545',
                          color: '#fff',
                          border: 'none',
                          borderRadius: '6px',
                          cursor: 'pointer',
                          fontSize: '0.85rem',
                          fontWeight: 500,
                          transition: 'background-color 0.2s',
                        }}
                        onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#c82333'}
                        onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#dc3545'}
                      >
                        Reject
                      </button>
                    </>
                  ) : v.status === 'rejected' ? (
                    <button
                      onClick={() => handleDeleteVolunteer(v.id)}
                      style={{
                        padding: '6px 12px',
                        background: '#dc3545',
                        color: '#fff',
                        border: 'none',
                        borderRadius: '6px',
                        cursor: 'pointer',
                        fontSize: '0.85rem',
                        fontWeight: 500,
                        transition: 'background-color 0.2s',
                      }}
                      onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#c82333'}
                      onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#dc3545'}
                    >
                      Delete
                    </button>
                  ) : (
                    <span style={{ color: '#6c757d', fontSize: '0.9rem' }}>No Action</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default VolunteersPage;
