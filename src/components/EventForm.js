import React, { useState } from "react";

function EventForm({ onAddEvent }) {
  const [formData, setFormData] = useState({
    title: "",
    date: "",
    time: "",
    location: "",
    description: "",
    volunteersNeeded: "",
    skillsRequired: "",
    contactEmail: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (onAddEvent) onAddEvent(formData);
    console.log("Event Submitted:", formData);
    setFormData({
      title: "",
      date: "",
      time: "",
      location: "",
      description: "",
      volunteersNeeded: "",
      skillsRequired: "",
      contactEmail: "",
    });
  };

  return (
    <form onSubmit={handleSubmit} style={formStyle}>
      <h2>Create New Event</h2>

      <input style={inputStyle} type="text" name="title" placeholder="Event Title" value={formData.title} onChange={handleChange} required />
      <input style={inputStyle} type="date" name="date" value={formData.date} onChange={handleChange} required />
      <input style={inputStyle} type="time" name="time" value={formData.time} onChange={handleChange} required />
      <input style={inputStyle} type="text" name="location" placeholder="Location" value={formData.location} onChange={handleChange} required />
      <textarea style={inputStyle} name="description" placeholder="Description" value={formData.description} onChange={handleChange} required />
      <input style={inputStyle} type="number" name="volunteersNeeded" placeholder="Volunteers Needed" value={formData.volunteersNeeded} onChange={handleChange} required />
      <input style={inputStyle} type="text" name="skillsRequired" placeholder="Skills Required" value={formData.skillsRequired} onChange={handleChange} />
      <input style={inputStyle} type="email" name="contactEmail" placeholder="Contact Email" value={formData.contactEmail} onChange={handleChange} required />

      <button type="submit" style={buttonStyle}>Create Event</button>
    </form>
  );
}

const formStyle = {
  display: "flex",
  flexDirection: "column",
  background: "#fff",
  padding: "20px",
  borderRadius: "8px",
  boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
  marginTop: "20px",
};

const inputStyle = {
  marginBottom: "10px",
  padding: "8px",
  border: "1px solid #ccc",
  borderRadius: "5px",
};

const buttonStyle = {
  padding: "10px",
  border: "none",
  borderRadius: "5px",
  backgroundColor: "#4CAF50",
  color: "white",
  cursor: "pointer",
  fontWeight: "bold",
};

export default EventForm;
