import React from "react";
import { useNavigate } from "react-router-dom";

export default function PLDashboard() {
  const navigate = useNavigate();

  return (
    <div className="dashboard pl">
      <h1>Program Leader Dashboard</h1>
      <p>Manage courses, assign lecturers, view reports, monitoring, classes, and ratings.</p>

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

        <div className="card">
          <h3>Ratings</h3>
          <p>View and manage ratings.</p>
          <button onClick={() => navigate("/rating")}>Access Now</button>
        </div>
      </div>
    </div>
  );
}
