import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./auth.css";                 // ✅ import the styles here

function LoginPage() {
  const [role, setRole] = useState("passenger");

  return (
    <div className="page-bg">
      <div className="card auth-card shadow-lg border-0 bg-dark text-white">
        <div className="card-body p-4">
          <h2 className="h3 text-center fw-bold mb-4 auth-title">🚖 Smart Ride System</h2>

          {/* Role toggle */}
          <div className="btn-group w-100 mb-4" role="group" aria-label="Role">
            <button
              type="button"
              className={`btn ${role === "passenger" ? "btn-danger" : "btn-outline-danger"}`}
              onClick={() => setRole("passenger")}
            >
              Passenger
            </button>
            <button
              type="button"
              className={`btn ${role === "driver" ? "btn-info" : "btn-outline-info"}`}
              onClick={() => setRole("driver")}
            >
              Driver
            </button>
          </div>

          {/* Form */}
          <form>
            <div className="mb-3 text-start">
              <label className="form-label">Email</label>
              <input type="email" className="form-control" placeholder="Enter your email" />
            </div>

            <div className="mb-3 text-start">
              <label className="form-label">Password</label>
              <input type="password" className="form-control" placeholder="Enter your password" />
            </div>

            <button type="submit" className="btn btn-primary w-100">Login</button>
          </form>

          <div className="text-center mt-3">
            <Link to="/register" className="text-decoration-underline link-lightish">
              🌟 New user? Register here
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;
