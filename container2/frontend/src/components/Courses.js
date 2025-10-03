import React, { useState, useEffect } from "react";

export default function Courses({ role }) {
  const [courses, setCourses] = useState([]);
  const [lecturers, setLecturers] = useState([]);
  const [q, setQ] = useState("");
  const [newCourse, setNewCourse] = useState({ name: "", code: "", stream: "" });

  async function loadCourses() {
    const token = localStorage.getItem("token");
    const res = await fetch("/api/courses?q=" + encodeURIComponent(q), {
      headers: { Authorization: "Bearer " + token },
    });
    if (res.ok) setCourses(await res.json());
  }

  async function loadLecturers() {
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

  async function addCourse(e) {
    e.preventDefault();
    const token = localStorage.getItem("token");
    const res = await fetch("/api/courses", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: "Bearer " + token },
      body: JSON.stringify(newCourse),
    });
    if (res.ok) {
      loadCourses();
      setNewCourse({ name: "", code: "", stream: "" });
    }
  }

  async function assignLecturer(courseId, lecturerId) {
    const token = localStorage.getItem("token");
    await fetch("/api/courses/" + courseId, {
      method: "PUT",
      headers: { "Content-Type": "application/json", Authorization: "Bearer " + token },
      body: JSON.stringify({ lecturer_id: lecturerId }),
    });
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
          />
          <input
            className="form-control mb-2"
            placeholder="Code"
            value={newCourse.code}
            onChange={(e) => setNewCourse({ ...newCourse, code: e.target.value })}
          />
          <input
            className="form-control mb-2"
            placeholder="Stream"
            value={newCourse.stream}
            onChange={(e) => setNewCourse({ ...newCourse, stream: e.target.value })}
          />
          <button className="btn btn-primary">Add Course</button>
        </form>
      )}

      <form onSubmit={(e) => { e.preventDefault(); loadCourses(); }} className="mb-2 d-flex">
        <input
          className="form-control me-2"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search courses"
        />
        <button className="btn btn-secondary">Search</button>
      </form>

      {courses.map((c) => (
        <div key={c.id} className="border p-2 mb-2">
          {c.name} ({c.code}) - {c.stream}
          {role === "pl" && (
            <select
              onChange={(e) => assignLecturer(c.id, e.target.value)}
              className="ms-2"
            >
              <option>Assign Lecturer</option>
              {lecturers.map((l) => (
                <option key={l.id} value={l.id}>{l.full_name}</option>
              ))}
            </select>
          )}
        </div>
      ))}
    </div>
  );
}
