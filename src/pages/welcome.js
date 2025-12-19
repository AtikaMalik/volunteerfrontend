import React from "react";
import { Link } from "react-router-dom";
import "./welcome.css";

function Welcome() {
  return (
    <div
      className="welcome-container"
      style={{
        backgroundImage: `url(${process.env.PUBLIC_URL}/volunteers.png)`,
      }}
    >
      {/* Gradient overlay */}
      <div className="overlay"></div>

      {/* Top-right login/signup buttons */}
      <div className="top-right-buttons">
        <Link to="/login" className="small-btn">
          Login
        </Link>
        <Link to="/signup" className="small-btn">
          Signup
        </Link>
      </div>

      {/* Right-side Logo + App Name */}
      <div className="logo-section">
        <img
          src={`${process.env.PUBLIC_URL}/logo.png`}
          alt="Logo"
          className="logo"
        />
        <h1 className="app-name">
          Welcome to
          <br />
          Volunteer
          <br />
          Coordination App
        </h1>
      </div>
    </div>
  );
}

export default Welcome;
