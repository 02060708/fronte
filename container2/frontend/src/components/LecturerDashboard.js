import React from "react";
import { useNavigate } from "react-router-dom";

export default function LecturerDashboard() {
  const navigate = useNavigate();

  return (
    <div className="dashboard lecturer">
      <h1>Lecturer Dashboard</h1>
      <p>Submit reports, view classes, monitor content delivery, and see ratings.</p>

      <div className="cards">
        <div className="card">
          <h3>Monitoring</h3>
          <p>Monitor content delivery and progress.</p>
          <button onClick={() => navigate("/monitoring")}>Access Now</button>
        </div>

        <div className="card">
          <h3>Reports</h3>
          <p>Submit and view reports.</p>
          <button onClick={() => navigate("/reports")}>Access Now</button>
        </div>

        <div className="card">
          <h3>Classes</h3>
          <p>View and manage your classes.</p>
          <button onClick={() => navigate("/classes")}>Access Now</button>
        </div>

        <div className="card">
          <h3>Ratings</h3>
          <p>View ratings and feedback.</p>
          <button onClick={() => navigate("/rating")}>Access Now</button>
        </div>
      </div>
    </div>
  );
}
