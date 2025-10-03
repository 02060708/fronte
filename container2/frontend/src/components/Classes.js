import React, { useState, useEffect } from "react";

export default function Classes({ role }) {
  const [classes, setClasses] = useState([]);
  const [q, setQ] = useState("");

  async function loadClasses() {
    const token = localStorage.getItem("token");
    const res = await fetch("/api/classes?q=" + encodeURIComponent(q), {
      headers: { Authorization: "Bearer " + token },
    });
    if (res.ok) setClasses(await res.json());
  }

  useEffect(() => {
    loadClasses();
  }, []);

  function search(e) {
    e.preventDefault();
    loadClasses();
  }

  return (
    <div className="card p-3 mb-3">
      <h5>Classes</h5>
      <form onSubmit={search} className="mb-2 d-flex">
        <input
          className="form-control me-2"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search classes"
        />
        <button className="btn btn-secondary">Search</button>
      </form>

      {classes.map((c) => (
        <div key={c.id} className="border p-2 mb-2">
          {c.name} ({c.code})
          {role === "lecturer" && <span> - {c.lecturer_name}</span>}
        </div>
      ))}
    </div>
  );
}
