import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import "./Signup.css";

function Signup() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [role, setRole] = useState("volunteer");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault(); // ✅ prevent default page reload

    if (password !== confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    try {
      // ✅ POST request to backend (correct URL and method)
      const response = await axios.post(
        "http://192.168.137.39:5000/api/auth/register", // backend URL
        {
          name: fullName,
          email,
          password,
          role,
        },
        {
          headers: {
            "Content-Type": "application/json",
            "Cache-Control": "no-cache", // prevent 304 caching
          },
        }
      );

      console.log("Signup Response:", response);
      console.log("Response data:", response.data); // ✅ check token

      const { token, user } = response.data;

      if (!token) {
        alert("Signup failed: No token received from backend.");
        return;
      }

      // ✅ Store token and user info
      localStorage.setItem("token", token);
      localStorage.setItem("userId", user.id);
      localStorage.setItem("userRole", role);
      localStorage.setItem("userName", fullName);

      // ✅ Redirect based on role
      if (role === "volunteer") navigate("/VolunteerDashboard");
      else if (role === "organization") navigate("/organization");
      else if (role === "admin") navigate("/admin");
    } catch (error) {
      console.error("Signup error:", error);
      const errorMessage =
        error.response?.data?.message || "Signup failed. Please try again.";
      alert(errorMessage);
    }
  };

  const handleRoleChange = (newRole) => setRole(newRole);

  return (
    <div className="glass-container">
      <div className="signup-box">
        <h2>Create Account</h2>
        <p className="subtitle">Sign up to start your journey</p>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Full Name"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            required
          />
          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Confirm Password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
          />

          <label className="role-label">Sign up as:</label>
          <div className="role-buttons">
            {["volunteer", "organization", "admin"].map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => handleRoleChange(r)}
                className={role === r ? "role-btn active" : "role-btn"}
              >
                {r.charAt(0).toUpperCase() + r.slice(1)}
              </button>
            ))}
          </div>

          <button type="submit" className="signup-btn">
            Sign Up
          </button>

          <p>
            Already have an account?{" "}
            <Link to="/login" id="register">
              Login here
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}

export default Signup;