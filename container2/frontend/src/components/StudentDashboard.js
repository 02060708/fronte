import React from "react";
import { useNavigate } from "react-router-dom";

export default function StudentDashboard() {
  const navigate = useNavigate();

  return (
    <div className="dashboard student">
      <h1>Student Dashboard</h1>
      <p>View monitoring and rate lecturers/courses.</p>

      <div className="cards">
        <div className="card">
          <h3>Monitoring</h3>
          <p>Monitor your progress and activities.</p>
          <button onClick={() => navigate("/monitoring")}>Access Now</button>
        </div>

        <div className="card">
          <h3>Rating</h3>
          <p>Rate lecturers and courses.</p>
          <button onClick={() => navigate("/rating")}>Access Now</button>
        </div>
      </div>
    </div>
  );
}
