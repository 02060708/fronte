import React, { useState, useEffect } from 'react';

export default function ReportsList() {
  const [reports, setReports] = useState([]);
  const [courses, setCourses] = useState([]);
  const [classes, setClasses] = useState([]);
  const [lecturers, setLecturers] = useState([]);
  const [q, setQ] = useState('');
  const [userRole, setUserRole] = useState('');
  const [userStream, setUserStream] = useState('');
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
  const [feedbackForm, setFeedbackForm] = useState({
    report_id: '',
    rating: '',
    comment: ''
  });
  const [showFeedbackModal, setShowFeedbackModal] = useState(false);

  const token = localStorage.getItem('token');

  // Get user role from token
  useEffect(() => {
    if (token) {
      try {
        const payload = JSON.parse(atob(token.split('.')[1]));
        setUserRole(payload.role);
        setUserStream(payload.stream);
      } catch (err) {
        console.error("Error parsing token:", err);
      }
    }
  }, [token]);

  // Load reports
  async function loadReports() {
    const res = await fetch('/api/reports?q=' + encodeURIComponent(q), {
      headers: { 'Authorization': 'Bearer ' + token }
    });
    if (res.ok) setReports(await res.json());
  }

  // Load courses (filtered by stream for PL and PRL)
  async function loadCourses() {
    let url = '/api/courses';
    if (userRole === 'pl' || userRole === 'prl') {
      url += `?stream=${userStream}`;
    }
    const res = await fetch(url, {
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

  // Load lecturers (filtered by stream for PL and PRL)
  async function loadLecturers() {
    let url = '/api/users?role=lecturer';
    if (userRole === 'pl' || userRole === 'prl') {
      url += `&stream=${userStream}`;
    }
    const res = await fetch(url, {
      headers: { 'Authorization': 'Bearer ' + token }
    });
    if (res.ok) setLecturers(await res.json());
  }

  useEffect(() => {
    loadReports();
    loadCourses();
    loadClasses();
    loadLecturers();
  }, [userRole, userStream]);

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

  async function submitFeedback(e) {
    e.preventDefault();
    const res = await fetch('/api/reports/feedback', {
      method: 'POST',
      headers: {
        'Authorization': 'Bearer ' + token,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(feedbackForm)
    });
    if (res.ok) {
      alert('Feedback submitted!');
      setFeedbackForm({
        report_id: '',
        rating: '',
        comment: ''
      });
      setShowFeedbackModal(false);
      loadReports();
    } else {
      const err = await res.json();
      alert('Error: ' + err.error);
    }
  }

  function openFeedbackModal(reportId) {
    setFeedbackForm({
      report_id: reportId,
      rating: '',
      comment: ''
    });
    setShowFeedbackModal(true);
  }

  function exportExcel() {
    window.open('/api/reports/export?q=' + encodeURIComponent(q));
  }

  // Filter classes based on selected course
  const filteredClasses = form.course_id 
    ? classes.filter(cls => cls.course_id == form.course_id)
    : classes;

  return (
    <div className="card p-3 mb-3">
      <h5>Reports Management - {userStream} Stream</h5>

      {/* Search and Export */}
      <div className="row mb-3">
        <div className="col-md-8">
          <form onSubmit={search} className="d-flex">
            <input
              className="form-control me-2"
              placeholder="Search reports by course, lecturer, or topic..."
              value={q}
              onChange={e => setQ(e.target.value)}
            />
            <button className="btn btn-secondary">Search</button>
          </form>
        </div>
        <div className="col-md-4 text-end">
          <button className="btn btn-outline-success" onClick={exportExcel}>
             Download Excel
          </button>
        </div>
      </div>

      {/* Report creation form - Only for Lecturer, PL, PRL */}
      {['lecturer', 'pl', 'prl'].includes(userRole) && (
        <div className="card mb-4">
          <div className="card-header">
            <h6>Create New Report</h6>
          </div>
          <div className="card-body">
            <form onSubmit={submitReport}>
              <div className="row">
                <div className="col-md-4 mb-2">
                  <label className="form-label">Course *</label>
                  <select
                    className="form-select"
                    value={form.course_id}
                    onChange={e => setForm({ ...form, course_id: e.target.value, class_id: '' })}
                    required
                  >
                    <option value="">Select Course</option>
                    {courses.map(c => (
                      <option key={c.id} value={c.id}>{c.name} ({c.code})</option>
                    ))}
                  </select>
                </div>

                <div className="col-md-4 mb-2">
                  <label className="form-label">Class *</label>
                  <select
                    className="form-select"
                    value={form.class_id}
                    onChange={e => setForm({ ...form, class_id: e.target.value })}
                    required
                  >
                    <option value="">Select Class</option>
                    {filteredClasses.map(cl => (
                      <option key={cl.id} value={cl.id}>{cl.name}</option>
                    ))}
                  </select>
                </div>

                <div className="col-md-4 mb-2">
                  <label className="form-label">Lecturer</label>
                  <select
                    className="form-select"
                    value={form.lecturer_id}
                    onChange={e => setForm({ ...form, lecturer_id: e.target.value })}
                  >
                    <option value="">Select Lecturer</option>
                    {lecturers.map(l => (
                      <option key={l.id} value={l.id}>{l.full_name}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="row">
                <div className="col-md-6 mb-2">
                  <label className="form-label">Week of Reporting *</label>
                  <input 
                    type="text" 
                    className="form-control" 
                    placeholder="e.g., Week 1, Semester 1"
                    value={form.week_of_reporting} 
                    onChange={e => setForm({ ...form, week_of_reporting: e.target.value })} 
                    required
                  />
                </div>
                <div className="col-md-6 mb-2">
                  <label className="form-label">Lecture Date *</label>
                  <input 
                    type="date" 
                    className="form-control" 
                    value={form.lecture_date} 
                    onChange={e => setForm({ ...form, lecture_date: e.target.value })} 
                    required
                  />
                </div>
              </div>

              <div className="row">
                <div className="col-md-6 mb-2">
                  <label className="form-label">Topic Taught *</label>
                  <input 
                    type="text" 
                    className="form-control" 
                    placeholder="Topic covered in this lecture"
                    value={form.topic_taught} 
                    onChange={e => setForm({ ...form, topic_taught: e.target.value })} 
                    required
                  />
                </div>
                <div className="col-md-6 mb-2">
                  <label className="form-label">Venue *</label>
                  <input 
                    type="text" 
                    className="form-control" 
                    placeholder="Classroom/Lab location"
                    value={form.venue} 
                    onChange={e => setForm({ ...form, venue: e.target.value })} 
                    required
                  />
                </div>
              </div>

              <div className="mb-2">
                <label className="form-label">Learning Outcomes</label>
                <textarea 
                  className="form-control" 
                  placeholder="What students learned from this lecture"
                  rows="2"
                  value={form.learning_outcomes} 
                  onChange={e => setForm({ ...form, learning_outcomes: e.target.value })} 
                />
              </div>

              <div className="mb-2">
                <label className="form-label">Recommendations</label>
                <textarea 
                  className="form-control" 
                  placeholder="Any recommendations for improvement"
                  rows="2"
                  value={form.recommendations} 
                  onChange={e => setForm({ ...form, recommendations: e.target.value })} 
                />
              </div>

              <div className="row">
                <div className="col-md-6 mb-2">
                  <label className="form-label">Actual Students Present *</label>
                  <input 
                    type="number" 
                    className="form-control" 
                    placeholder="Number of students present"
                    value={form.actual_students_present} 
                    onChange={e => setForm({ ...form, actual_students_present: e.target.value })} 
                    required
                  />
                </div>
                <div className="col-md-6 mb-2">
                  <label className="form-label">Total Registered Students *</label>
                  <input 
                    type="number" 
                    className="form-control" 
                    placeholder="Total students registered"
                    value={form.total_registered_students} 
                    onChange={e => setForm({ ...form, total_registered_students: e.target.value })} 
                    required
                  />
                </div>
              </div>

              <div className="mb-2">
                <label className="form-label">Scheduled Time *</label>
                <input 
                  type="text" 
                  className="form-control" 
                  placeholder="e.g., 9:00 AM - 11:00 AM"
                  value={form.scheduled_time} 
                  onChange={e => setForm({ ...form, scheduled_time: e.target.value })} 
                  required
                />
              </div>

              <button type="submit" className="btn btn-primary">Create Report</button>
            </form>
          </div>
        </div>
      )}

      {/* Reports list */}
      <div className="card">
        <div className="card-header d-flex justify-content-between align-items-center">
          <h6>Reports ({reports.length})</h6>
          <span className="badge bg-primary">{userStream} Stream</span>
        </div>
        <div className="card-body">
          {reports.length === 0 ? (
            <p className="text-muted">No reports found.</p>
          ) : (
            reports.map(r => (
              <div key={r.id} className="border p-3 mb-3 rounded">
                <div className="d-flex justify-content-between align-items-start">
                  <div className="flex-grow-1">
                    <h6>{r.course_name} - {r.class_name}</h6>
                    <p className="mb-1"><strong>Topic:</strong> {r.topic_taught}</p>
                    <p className="mb-1"><strong>Lecturer:</strong> {r.lecturer_name}</p>
                    <p className="mb-1"><strong>Date:</strong> {new Date(r.lecture_date).toLocaleDateString()} | <strong>Time:</strong> {r.scheduled_time}</p>
                    <p className="mb-1"><strong>Venue:</strong> {r.venue} | <strong>Week:</strong> {r.week_of_reporting}</p>
                    <p className="mb-1"><strong>Attendance:</strong> {r.actual_students_present}/{r.total_registered_students} students</p>
                    
                    {r.learning_outcomes && (
                      <p className="mb-1"><strong>Learning Outcomes:</strong> {r.learning_outcomes}</p>
                    )}
                    
                    {r.recommendations && (
                      <p className="mb-1"><strong>Recommendations:</strong> {r.recommendations}</p>
                    )}
                    
                    <small className="text-muted">
                      Reported on: {new Date(r.created_at).toLocaleDateString()}
                    </small>
                  </div>
                  
                  {/* Feedback button for PRL */}
                  {userRole === 'prl' && (
                    <div className="ms-3">
                      <button 
                        className="btn btn-sm btn-outline-primary"
                        onClick={() => openFeedbackModal(r.id)}
                      >
                         Add Feedback
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Feedback Modal for PRL */}
      {showFeedbackModal && userRole === 'prl' && (
        <div className="modal show d-block" style={{backgroundColor: 'rgba(0,0,0,0.5)'}}>
          <div className="modal-dialog">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Add Feedback</h5>
                <button 
                  type="button" 
                  className="btn-close" 
                  onClick={() => setShowFeedbackModal(false)}
                ></button>
              </div>
              <div className="modal-body">
                <form onSubmit={submitFeedback}>
                  <div className="mb-3">
                    <label className="form-label">Rating (1-5)</label>
                    <select
                      className="form-select"
                      value={feedbackForm.rating}
                      onChange={e => setFeedbackForm({...feedbackForm, rating: e.target.value})}
                      required
                    >
                      <option value="">Select Rating</option>
                      <option value="1">1 - Poor</option>
                      <option value="2">2 - Fair</option>
                      <option value="3">3 - Good</option>
                      <option value="4">4 - Very Good</option>
                      <option value="5">5 - Excellent</option>
                    </select>
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Comment</label>
                    <textarea
                      className="form-control"
                      rows="4"
                      placeholder="Enter your feedback comments..."
                      value={feedbackForm.comment}
                      onChange={e => setFeedbackForm({...feedbackForm, comment: e.target.value})}
                      required
                    />
                  </div>
                  <div className="text-end">
                    <button 
                      type="button" 
                      className="btn btn-secondary me-2" 
                      onClick={() => setShowFeedbackModal(false)}
                    >
                      Cancel
                    </button>
                    <button type="submit" className="btn btn-primary">
                      Submit Feedback
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
