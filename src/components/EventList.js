import React, { useState } from "react";

function EventList({ events, onDeleteEvent }) {
  const [expanded, setExpanded] = useState({});

  if (!events || events.length === 0) {
    return <p style={{ marginTop: "12px", color: '#666' }}>No events created yet.</p>;
  }

  const toggle = (i) => setExpanded((s) => ({ ...s, [i]: !s[i] }));

  return (
    <div style={listContainer}>
      <h2 style={{ marginBottom: 12 }}>All Events</h2>
      {events.map((event, index) => (
        <div key={index} style={compactCard}>
          <div style={rowTop}>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <div style={titleRow}>
                <strong style={{ marginRight: 10 }}>{event.title}</strong>
                <span style={metaText}>{event.date} · {event.time}</span>
                <span style={{ ...metaText, marginLeft: 12 }}>{event.location}</span>
              </div>
              <div style={{ marginTop: 6 }}>
                <span style={smallMeta}><strong>Volunteers:</strong> {event.volunteersNeeded || '—'}</span>
                <span style={{ ...smallMeta, marginLeft: 10 }}><strong>Skills:</strong> {event.skillsRequired || 'None'}</span>
              </div>
            </div>

            <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
              <button style={detailsButton} onClick={() => toggle(index)}>{expanded[index] ? 'Hide' : 'Details'}</button>
              <button
                style={deleteButton}
                onClick={() => {
                  if (onDeleteEvent) onDeleteEvent(index);
                }}
              >
                Delete
              </button>
            </div>
          </div>

          {expanded[index] && (
            <div style={expandedArea}>
              <p style={{ margin: 0, color: '#333' }}>{event.description}</p>
              <p style={{ margin: '8px 0 0 0', color: '#444' }}><strong>Contact:</strong> {event.contactEmail}</p>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}


const listContainer = {
  marginTop: 12,
  background: 'transparent',
  padding: 0,
};

const compactCard = {
  background: '#fff',
  borderRadius: 8,
  padding: '10px 12px',
  marginBottom: 10,
  border: '1px solid #eee',
  boxShadow: '0 4px 12px rgba(15,15,15,0.03)',
};

const rowTop = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'flex-start',
  gap: 12,
};

const titleRow = {
  display: 'flex',
  alignItems: 'center',
  gap: 8,
  flexWrap: 'wrap',
};

const metaText = {
  color: '#666',
  fontSize: 13,
};

const smallMeta = {
  color: '#777',
  fontSize: 13,
};

const expandedArea = {
  marginTop: 10,
  paddingTop: 10,
  borderTop: '1px solid #f1f1f4',
};

export default EventList;

const deleteButton = {
  padding: '8px 12px',
  backgroundColor: '#e74c3c',
  color: '#fff',
  border: 'none',
  borderRadius: '4px',
  cursor: 'pointer',
  fontWeight: '600'
};

const detailsButton = {
  padding: '6px 10px',
  backgroundColor: '#4CAF50',
  color: '#fff',
  border: 'none',
  borderRadius: 6,
  cursor: 'pointer',
  fontWeight: 700,
  fontSize: 13,
};
