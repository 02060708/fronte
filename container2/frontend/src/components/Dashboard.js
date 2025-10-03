import React from "react";
import StudentDashboard from "./StudentDashboard";
import LecturerDashboard from "./LecturerDashboard";
import PLDashboard from "./PLDashboard";
import PRLDashboard from "./PRLDashboard";

export default function Dashboard() {
  const role = localStorage.getItem("role");

  switch (role) {
    case "student":
      return <StudentDashboard />;
    case "lecturer":
      return <LecturerDashboard />;
    case "pl":
      return <PLDashboard />;
    case "prl":
      return <PRLDashboard />;
    default:
      return <div>Unknown role. Please login again.</div>;
  }
}
