import React, { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route, Link, useNavigate, useLocation } from "react-router-dom";
import Login from "./components/Login";
import Register from "./components/Register";
import Dashboard from "./components/Dashboard";
import MonitoringForm from "./components/MonitoringForm";
import ReportsList from "./components/ReportsList";
import Courses from "./components/Courses";
import Classes from "./components/Classes";
import Rating from "./components/Rating";

// Protected route wrapper
function ProtectedRoute({ children }) {
  const token = localStorage.getItem("token");
  if (!token) {
    return <Navigate to="/login" replace />;
  }
  return children;
}

// Navbar inside App.js
function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();

  const [token, setToken] = useState(localStorage.getItem("token"));
  const [role, setRole] = useState(localStorage.getItem("role"));

  useEffect(() => {
    const handleStorageChange = () => {
      setToken(localStorage.getItem("token"));
      setRole(localStorage.getItem("role"));
    };

    window.addEventListener("storage", handleStorageChange);
    return () => window.removeEventListener("storage", handleStorageChange);
  }, []);

  const handleLogout = () => {
    localStorage.clear();
    setToken(null);
    setRole(null);
    navigate("/login");
  };

  // Hide role-based links on login/register
  if (location.pathname === "/login" || location.pathname === "/register") {
    return (
      <nav className="navbar">
        <div className="logo">LUCT Faculty</div>
        <ul className="nav-links">
          <li><Link to="/login">Login</Link></li>
          <li><Link to="/register">Register</Link></li>
        </ul>
      </nav>
    );
  }

  return (
    <nav className="navbar">
      <div className="logo">LUCT Faculty</div>
      <ul className="nav-links">
        {!token && (
          <>
            <li><Link to="/login">Login</Link></li>
            <li><Link to="/register">Register</Link></li>
          </>
        )}

        {token && (
          <>
            <li><Link to="/dashboard">Dashboard</Link></li>

            {role === "lecturer" && (
              <>
                <li><Link to="/monitoring">Monitoring</Link></li>
                <li><Link to="/reports">Reports</Link></li>
                <li><Link to="/classes">Classes</Link></li>
                <li><Link to="/rating">Ratings</Link></li>
              </>
            )}

            {role === "student" && (
              <>
                <li><Link to="/monitoring">Monitoring</Link></li>
                <li><Link to="/rating">Rating</Link></li>
              </>
            )}

            {(role === "pl" || role === "prl") && (
              <>
                <li><Link to="/courses">Courses</Link></li>
                <li><Link to="/reports">Reports</Link></li>
                <li><Link to="/monitoring">Monitoring</Link></li>
                <li><Link to="/classes">Classes</Link></li>
                <li><Link to="/rating">Ratings</Link></li>
              </>
            )}

            <li>
              <button className="btn" onClick={handleLogout}>Logout</button>
            </li>
          </>
        )}
      </ul>
    </nav>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <div className="container py-3">
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
          <Route path="/courses" element={<ProtectedRoute><Courses /></ProtectedRoute>} />
          <Route path="/reports" element={<ProtectedRoute><ReportsList /></ProtectedRoute>} />
          <Route path="/monitoring" element={<ProtectedRoute><MonitoringForm /></ProtectedRoute>} />
          <Route path="/classes" element={<ProtectedRoute><Classes /></ProtectedRoute>} />
          <Route path="/rating" element={<ProtectedRoute><Rating /></ProtectedRoute>} />

          <Route path="/" element={<Login />} />
        </Routes>
      </div>

      <footer>
        &copy; {new Date().getFullYear()} LUCT Faculty Reporting. All rights reserved.
      </footer>
    </BrowserRouter>
  );
}

export default App;
