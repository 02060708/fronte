import React from "react";
import { useNavigate } from "react-router-dom";

export default function PRLDashboard() {
  const navigate = useNavigate();

  return (
    <div className="dashboard prl">
      <h1>Principal Lecturer Dashboard</h1>
      <p>View courses under your stream, reports, monitoring, and classes.</p>

      <div className="cards">
        <div className="card">
          <h3>Sections</h3>
          <p>Manage and view courses.</p>
          <button onClick={() => navigate("/courses")}>Access Now</button>
        </div>

        <div className="card">
          <h3>Reports</h3>
          <p>View reports and schedules.</p>
          <button onClick={() => navigate("/reports")}>Access Now</button>
        </div>

        <div className="card">
          <h3>Monitoring</h3>
          <p>Monitor course progress and activities.</p>
          <button onClick={() => navigate("/monitoring")}>Access Now</button>
        </div>

        <div className="card">
          <h3>Classes</h3>
          <p>Manage classes and assignments.</p>
          <button onClick={() => navigate("/classes")}>Access Now</button>
        </div>
      </div>
    </div>
  );
}
