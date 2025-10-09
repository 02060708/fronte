import React, { useState, useEffect } from "react";

export default function Courses({ role }) {
  const [courses, setCourses] = useState([]);
  const [lecturers, setLecturers] = useState([]);
  const [q, setQ] = useState("");
  const [newCourse, setNewCourse] = useState({ name: "", code: "", stream: "" });

  // ------------------------
  // Load courses from backend
  // ------------------------
  async function loadCourses() {
    const token = localStorage.getItem("token");
    const res = await fetch("/api/courses?q=" + encodeURIComponent(q), {
      headers: { Authorization: "Bearer " + token },
    });
    if (res.ok) setCourses(await res.json());
  }

  // ------------------------
  // Load lecturers (for PL)
  // ------------------------
  async function loadLecturers() {
    if (role !== "pl") return;
    const token = localStorage.getItem("token");
    const res = await fetch("/api/users?role=lecturer", {
      headers: { Authorization: "Bearer " + token },
    });
    if (res.ok) setLecturers(await res.json());
  }

  useEffect(() => {
    loadCourses();
    loadLecturers();
  }, []);

  // ------------------------
  // Add new course (PL)
  // ------------------------
  async function addCourse(e) {
    e.preventDefault();
    const token = localStorage.getItem("token");
    const res = await fetch("/api/courses", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: "Bearer " + token },
      body: JSON.stringify(newCourse),
    });
    if (res.ok) {
      setNewCourse({ name: "", code: "", stream: "" });
      loadCourses();
    } else {
      const err = await res.json();
      alert(err.error || "Failed to add course");
    }
  }

  // ------------------------
  // Assign lecturer to course (PL)
  // ------------------------
  async function assignLecturer(courseId, lecturerId) {
    if (!lecturerId) return;
    const token = localStorage.getItem("token");
    const res = await fetch(`/api/courses/${courseId}/assign`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json", Authorization: "Bearer " + token },
      body: JSON.stringify({ lecturerId }),
    });
    if (res.ok) {
      loadCourses();
    } else {
      const err = await res.json();
      alert(err.error || "Failed to assign lecturer");
    }
  }

  // ------------------------
  // Search courses
  // ------------------------
  function search(e) {
    e.preventDefault();
    loadCourses();
  }

  return (
    <div className="card p-3 mb-3">
      <h5>Courses</h5>

      {role === "pl" && (
        <form onSubmit={addCourse} className="mb-3">
          <input
            className="form-control mb-2"
            placeholder="Course Name"
            value={newCourse.name}
            onChange={(e) => setNewCourse({ ...newCourse, name: e.target.value })}
            required
          />
          <input
            className="form-control mb-2"
            placeholder="Code"
            value={newCourse.code}
            onChange={(e) => setNewCourse({ ...newCourse, code: e.target.value })}
            required
          />
          <input
            className="form-control mb-2"
            placeholder="Stream"
            value={newCourse.stream}
            onChange={(e) => setNewCourse({ ...newCourse, stream: e.target.value })}
            required
          />
          <button className="btn btn-primary">Add Course</button>
        </form>
      )}

      <form onSubmit={search} className="mb-2 d-flex">
        <input
          className="form-control me-2"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search courses"
        />
        <button className="btn btn-secondary">Search</button>
      </form>

      {courses.length === 0 && <p>No courses found.</p>}

      {courses.map((c) => (
        <div key={c.id} className="border p-2 mb-2 d-flex justify-content-between align-items-center">
          <div>
            {c.name} ({c.code}) - {c.stream}
            {c.lecturer_name && ` | Lecturer: ${c.lecturer_name}`}
          </div>

          {role === "pl" && (
            <select
              className="form-select w-auto"
              onChange={(e) => assignLecturer(c.id, e.target.value)}
              defaultValue=""
            >
              <option value="">Assign Lecturer</option>
              {lecturers.map((l) => (
                <option key={l.id} value={l.id}>
                  {l.full_name}
                </option>
              ))}
            </select>
          )}
        </div>
      ))}
    </div>
  );
}
