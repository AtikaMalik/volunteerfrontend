import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import "./Login.css"; // Import external CSS

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [role, setRole] = useState("user");
  const [remember, setRemember] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post(
        "http://192.168.137.39:5000/api/auth/login",
        {
          email,
          password,
        }
      );

      const { token, user } = response.data;

      // Store in localStorage
      localStorage.setItem("token", token);
      localStorage.setItem("userId", user.id);
      localStorage.setItem("userRole", user.role);
      localStorage.setItem("userName", user.name);

      // Redirect based on backend role
      if (user.role === "volunteer") {
        navigate("/VolunteerDashboard");
      } else if (user.role === "organization") {
        navigate("/organization");
      } else if (user.role === "admin") {
        navigate("/admin");
      }
    } catch (error) {
      console.error("Login error:", error);
      const errorMessage =
        error.response?.data?.msg || "Login failed. Please try again.";
      alert(errorMessage);
    }
  };

  const handleRoleChange = (newRole) => setRole(newRole);

  return (
    <div className="glass-container">
      <div className="login-box">
        <h2>Welcome Back</h2>
        <p className="subtitle">Login to continue your journey</p>

        <form onSubmit={handleSubmit}>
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

          <label className="role-label">Login as:</label>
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

          <div className="options">
            <label>
              <input
                type="checkbox"
                checked={remember}
                onChange={() => setRemember(!remember)}
              />{" "}
              Remember me
            </label>
            <Link to="#" className="forgot">
              Forgot Password?
            </Link>
          </div>

          <button type="submit" className="login-btn">
            Sign In
          </button>

          <p>
            Don’t have an account?{" "}
            <Link to="/signup" id="register">
              Register here
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}

export default Login;