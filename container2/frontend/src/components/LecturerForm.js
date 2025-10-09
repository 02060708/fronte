import React, { useState, useEffect } from 'react';

export default function ReportsList() {
  const [reports, setReports] = useState([]);
  const [courses, setCourses] = useState([]);
  const [classes, setClasses] = useState([]);
  const [lecturers, setLecturers] = useState([]);
  const [q, setQ] = useState('');
  const [form, setForm] = useState({
    course_id: '',
    class_id: '',
    lecturer_id: '',
    week_of_reporting: '',
    lecture_date: '',
    topic_taught: '',
    learning_outcomes: '',
    recommendations: '',
    actual_students_present: '',
    total_registered_students: '',
    venue: '',
    scheduled_time: ''
  });

  const token = localStorage.getItem('token');

  // Load reports
  async function loadReports() {
    const res = await fetch('/api/reports?q=' + encodeURIComponent(q), {
      headers: { 'Authorization': 'Bearer ' + token }
    });
    if (res.ok) setReports(await res.json());
  }

  // Load courses
  async function loadCourses() {
    const res = await fetch('/api/courses', {
      headers: { 'Authorization': 'Bearer ' + token }
    });
    if (res.ok) setCourses(await res.json());
  }

  // Load classes
  async function loadClasses() {
    const res = await fetch('/api/classes', {
      headers: { 'Authorization': 'Bearer ' + token }
    });
    if (res.ok) setClasses(await res.json());
  }

  // Load lecturers
  async function loadLecturers() {
    const res = await fetch('/api/users?role=lecturer', {
      headers: { 'Authorization': 'Bearer ' + token }
    });
    if (res.ok) setLecturers(await res.json());
  }

  useEffect(() => {
    loadReports();
    loadCourses();
    loadClasses();
    loadLecturers();
  }, []);

  function search(e) {
    e.preventDefault();
    loadReports();
  }

  async function submitReport(e) {
    e.preventDefault();
    const res = await fetch('/api/reports', {
      method: 'POST',
      headers: {
        'Authorization': 'Bearer ' + token,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(form)
    });
    if (res.ok) {
      alert('Report created!');
      setForm({
        course_id: '',
        class_id: '',
        lecturer_id: '',
        week_of_reporting: '',
        lecture_date: '',
        topic_taught: '',
        learning_outcomes: '',
        recommendations: '',
        actual_students_present: '',
        total_registered_students: '',
        venue: '',
        scheduled_time: ''
      });
      loadReports();
    } else {
      const err = await res.json();
      alert('Error: ' + err.error);
    }
  }

  function exportExcel() {
    window.open('/api/reports/export?q=' + encodeURIComponent(q));
  }

  return (
    <div className="card p-3 mb-3">
      <h5>Reports</h5>

      {/* Search */}
      <form onSubmit={search} className="d-flex mb-2">
        <input
          className="form-control me-2"
          placeholder="Search"
          value={q}
          onChange={e => setQ(e.target.value)}
        />
        <button className="btn btn-secondary">Search</button>
      </form>

      <button className="btn btn-outline-success mb-2" onClick={exportExcel}>Download Excel</button>

      {/* Report creation form */}
      <form onSubmit={submitReport} className="mb-3">
        <div className="mb-2">
          <select
            className="form-select"
            value={form.course_id}
            onChange={e => setForm({ ...form, course_id: e.target.value })}
          >
            <option value="">Select Course</option>
            {courses.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
        </div>

        <div className="mb-2">
          <select
            className="form-select"
            value={form.class_id}
            onChange={e => setForm({ ...form, class_id: e.target.value })}
          >
            <option value="">Select Class</option>
            {classes.map(cl => <option key={cl.id} value={cl.id}>{cl.name}</option>)}
          </select>
        </div>

        <div className="mb-2">
          <select
            className="form-select"
            value={form.lecturer_id}
            onChange={e => setForm({ ...form, lecturer_id: e.target.value })}
          >
            <option value="">Select Lecturer</option>
            {lecturers.map(l => <option key={l.id} value={l.id}>{l.full_name}</option>)}
          </select>
        </div>

        <input type="text" className="form-control mb-2" placeholder="Week of Reporting" value={form.week_of_reporting} onChange={e => setForm({ ...form, week_of_reporting: e.target.value })} />
        <input type="date" className="form-control mb-2" placeholder="Lecture Date" value={form.lecture_date} onChange={e => setForm({ ...form, lecture_date: e.target.value })} />
        <input type="text" className="form-control mb-2" placeholder="Topic Taught" value={form.topic_taught} onChange={e => setForm({ ...form, topic_taught: e.target.value })} />
        <input type="text" className="form-control mb-2" placeholder="Learning Outcomes" value={form.learning_outcomes} onChange={e => setForm({ ...form, learning_outcomes: e.target.value })} />
        <input type="text" className="form-control mb-2" placeholder="Recommendations" value={form.recommendations} onChange={e => setForm({ ...form, recommendations: e.target.value })} />
        <input type="number" className="form-control mb-2" placeholder="Actual Students Present" value={form.actual_students_present} onChange={e => setForm({ ...form, actual_students_present: e.target.value })} />
        <input type="number" className="form-control mb-2" placeholder="Total Registered Students" value={form.total_registered_students} onChange={e => setForm({ ...form, total_registered_students: e.target.value })} />
        <input type="text" className="form-control mb-2" placeholder="Venue" value={form.venue} onChange={e => setForm({ ...form, venue: e.target.value })} />
        <input type="text" className="form-control mb-2" placeholder="Scheduled Time" value={form.scheduled_time} onChange={e => setForm({ ...form, scheduled_time: e.target.value })} />

        <button type="submit" className="btn btn-primary">Create Report</button>
      </form>

      {/* Reports list */}
      {reports.map(r => (
        <div key={r.id} className="border p-2 mb-2">
          <b>{r.course_name}</b> | {r.topic_taught} | Lecturer: {r.lecturer_name} | Present: {r.actual_students_present}/{r.total_registered_students}
        </div>
      ))}
    </div>
  );
}
