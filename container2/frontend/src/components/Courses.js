import React, { useState, useEffect } from "react";

export default function Courses() {
  const [courses, setCourses] = useState([]);
  const [lecturers, setLecturers] = useState([]);
  const [stats, setStats] = useState(null);
  const [q, setQ] = useState("");
  const [userRole, setUserRole] = useState('');
  const [userStream, setUserStream] = useState('');
  const [newCourse, setNewCourse] = useState({ 
    faculty_id: "", 
    name: "", 
    code: "", 
    stream: "", 
    lecturer_id: "" 
  });
  const [activeTab, setActiveTab] = useState('courses');

  // Get user role from token
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      try {
        const payload = JSON.parse(atob(token.split('.')[1]));
        setUserRole(payload.role);
        setUserStream(payload.stream);
        if (payload.role === 'pl' && payload.stream) {
          setNewCourse(prev => ({ ...prev, stream: payload.stream }));
        }
      } catch (err) {
        console.error("Error parsing token:", err);
      }
    }
  }, []);

  // Load courses
  async function loadCourses() {
    const token = localStorage.getItem("token");
    try {
      const res = await fetch("/api/courses?q=" + encodeURIComponent(q), {
        headers: { Authorization: "Bearer " + token },
      });
      if (res.ok) {
        const data = await res.json();
        setCourses(data);
      }
    } catch (err) {
      console.error("Failed to load courses:", err);
    }
  }

  // Load lecturers
  async function loadLecturers() {
    const token = localStorage.getItem("token");
    try {
      const res = await fetch("/api/lecturers", {
        headers: { Authorization: "Bearer " + token },
      });
      if (res.ok) {
        const data = await res.json();
        setLecturers(data);
      }
    } catch (err) {
      console.error("Failed to load lecturers:", err);
    }
  }

  // Load stats for PRL
  async function loadStats() {
    if (userRole !== 'prl') return;
    
    const token = localStorage.getItem("token");
    try {
      const res = await fetch("/api/courses/stats", {
        headers: { Authorization: "Bearer " + token },
      });
      if (res.ok) {
        const data = await res.json();
        setStats(data);
      }
    } catch (err) {
      console.error("Failed to load stats:", err);
    }
  }

  useEffect(() => {
    loadCourses();
    loadLecturers();
    if (userRole === 'prl') {
      loadStats();
    }
  }, [userRole]);

  // Add new course (PL only)
  async function addCourse(e) {
    e.preventDefault();
    const token = localStorage.getItem("token");
    
    if (!newCourse.name || !newCourse.code || !newCourse.stream) {
      alert("Please fill in Course Name, Code, and Stream");
      return;
    }

    try {
      const res = await fetch("/api/courses", {
        method: "POST",
        headers: { 
          "Content-Type": "application/json", 
          Authorization: "Bearer " + token 
        },
        body: JSON.stringify(newCourse),
      });
      
      if (res.ok) {
        setNewCourse({ 
          faculty_id: "", 
          name: "", 
          code: "", 
          stream: userStream || "", 
          lecturer_id: "" 
        });
        loadCourses();
        alert("Course added successfully!");
      } else {
        const err = await res.json();
        alert(err.error || "Failed to add course");
      }
    } catch (err) {
      console.error("Failed to add course:", err);
      alert("Failed to add course");
    }
  }

  // Assign lecturer (PL only)
  async function assignLecturer(courseId, lecturerId) {
    if (!lecturerId) return;
    
    const token = localStorage.getItem("token");
    try {
      const res = await fetch(`/api/courses/${courseId}/assign`, {
        method: "PATCH",
        headers: { 
          "Content-Type": "application/json", 
          Authorization: "Bearer " + token 
        },
        body: JSON.stringify({ lecturerId }),
      });
      
      if (res.ok) {
        loadCourses();
        alert("Lecturer assigned successfully!");
      } else {
        const err = await res.json();
        alert(err.error || "Failed to assign lecturer");
      }
    } catch (err) {
      console.error("Failed to assign lecturer:", err);
      alert("Failed to assign lecturer");
    }
  }

  // Search courses
  function search(e) {
    e.preventDefault();
    loadCourses();
  }

  return (
    <div className="card p-3 mb-3">
      <h5>Course Management - {userStream} Stream</h5>

      {/* Stats Overview for PRL */}
      {userRole === 'prl' && stats && (
        <div className="row mb-4">
          <div className="col-md-3">
            <div className="card bg-primary text-white">
              <div className="card-body text-center">
                <h4>{stats.overview.total_courses}</h4>
                <p>Total Courses</p>
              </div>
            </div>
          </div>
          <div className="col-md-3">
            <div className="card bg-success text-white">
              <div className="card-body text-center">
                <h4>{stats.overview.assigned_courses}</h4>
                <p>Assigned Courses</p>
              </div>
            </div>
          </div>
          <div className="col-md-3">
            <div className="card bg-warning text-white">
              <div className="card-body text-center">
                <h4>{stats.overview.unassigned_courses}</h4>
                <p>Unassigned Courses</p>
              </div>
            </div>
          </div>
          <div className="col-md-3">
            <div className="card bg-info text-white">
              <div className="card-body text-center">
                <h4>{stats.overview.total_lecturers}</h4>
                <p>Total Lecturers</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Navigation Tabs for PRL */}
      {userRole === 'prl' && (
        <ul className="nav nav-tabs mb-3">
          <li className="nav-item">
            <button 
              className={`nav-link ${activeTab === 'courses' ? 'active' : ''}`}
              onClick={() => setActiveTab('courses')}
            >
              Courses
            </button>
          </li>
          <li className="nav-item">
            <button 
              className={`nav-link ${activeTab === 'lecturers' ? 'active' : ''}`}
              onClick={() => setActiveTab('lecturers')}
            >
               Lecturers
            </button>
          </li>
          <li className="nav-item">
            <button 
              className={`nav-link ${activeTab === 'stats' ? 'active' : ''}`}
              onClick={() => setActiveTab('stats')}
            >
               Statistics
            </button>
          </li>
        </ul>
      )}

      {/* ADD COURSE FORM - Only for PL */}
      {userRole === 'pl' && (
        <div className="mb-4 p-3 border rounded bg-light">
          <h6 className="text-primary mb-3">Add New Course</h6>
          <form onSubmit={addCourse}>
            <div className="row g-2">
              <div className="col-md-3">
                <input
                  className="form-control"
                  placeholder="Course Name *"
                  value={newCourse.name}
                  onChange={(e) => setNewCourse({ ...newCourse, name: e.target.value })}
                  required
                />
              </div>
              
              <div className="col-md-2">
                <input
                  className="form-control"
                  placeholder="Course Code *"
                  value={newCourse.code}
                  onChange={(e) => setNewCourse({ ...newCourse, code: e.target.value })}
                  required
                />
              </div>

              <div className="col-md-2">
                <input
                  className="form-control"
                  placeholder="Stream *"
                  value={newCourse.stream}
                  onChange={(e) => setNewCourse({ ...newCourse, stream: e.target.value })}
                  required
                />
              </div>

              <div className="col-md-3">
                <select
                  className="form-control"
                  value={newCourse.lecturer_id}
                  onChange={(e) => setNewCourse({ ...newCourse, lecturer_id: e.target.value })}
                >
                  <option value="">Assign Lecturer (Optional)</option>
                  {lecturers.map(lecturer => (
                    <option key={lecturer.id} value={lecturer.id}>
                      {lecturer.full_name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="col-md-2">
                <button type="submit" className="btn btn-success w-100">Add Course</button>
              </div>
            </div>
          </form>
        </div>
      )}

      {/* Search Section */}
      <div className="mb-3">
        <form onSubmit={search} className="d-flex">
          <input
            className="form-control me-2"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder={`Search ${activeTab === 'lecturers' ? 'lecturers' : 'courses'}...`}
          />
          <button type="submit" className="btn btn-primary">Search</button>
        </form>
      </div>

      {/* Content based on active tab */}
      {activeTab === 'courses' && (
        <div>
          <h6>Courses ({courses.length})</h6>
          
          {courses.length === 0 ? (
            <p className="text-muted">No courses found.</p>
          ) : (
            courses.map((course) => (
              <div key={course.id} className="border p-3 mb-2 rounded">
                <div className="d-flex justify-content-between align-items-start">
                  <div className="flex-grow-1">
                    <h6 className="mb-1">{course.name} ({course.code})</h6>
                    <p className="mb-1 text-muted">
                      <strong>Stream:</strong> {course.stream} | 
                      <strong> Faculty:</strong> {course.faculty_name || 'N/A'} | 
                      <strong> Lecturer:</strong> {course.lecturer_name ? (
                        <span className="text-success">{course.lecturer_name}</span>
                      ) : (
                        <span className="text-warning">Not assigned</span>
                      )}
                    </p>
                  </div>
                  
                  {/* Assign Lecturer Dropdown - Only for PL */}
                  {userRole === 'pl' && (
                    <div className="ms-3">
                      <select
                        className="form-select"
                        style={{width: '200px'}}
                        onChange={(e) => assignLecturer(course.id, e.target.value)}
                        value={course.lecturer_id || ""}
                      >
                        <option value="">Assign Lecturer</option>
                        {lecturers.map((lecturer) => (
                          <option key={lecturer.id} value={lecturer.id}>
                            {lecturer.full_name}
                          </option>
                        ))}
                      </select>
                    </div>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* Lecturers Tab - For PRL */}
      {activeTab === 'lecturers' && userRole === 'prl' && (
        <div>
          <h6>Lecturers in {userStream} Stream ({lecturers.length})</h6>
          
          {lecturers.length === 0 ? (
            <p className="text-muted">No lecturers found in your stream.</p>
          ) : (
            <div className="row">
              {lecturers.map((lecturer) => (
                <div key={lecturer.id} className="col-md-6 mb-3">
                  <div className="card h-100">
                    <div className="card-body">
                      <h6 className="card-title">{lecturer.full_name}</h6>
                      <p className="card-text mb-1">
                        <small className="text-muted">Username: {lecturer.username}</small>
                      </p>
                      <p className="card-text mb-1">
                        <small className="text-muted">Stream: {lecturer.stream}</small>
                      </p>
                      <p className="card-text">
                        <strong>Assigned Courses:</strong> {
                          courses.filter(course => course.lecturer_id === lecturer.id).length
                        }
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Statistics Tab - For PRL */}
      {activeTab === 'stats' && userRole === 'prl' && stats && (
        <div>
          <h6>Course Statistics for {userStream} Stream</h6>
          
          <div className="card mb-4">
            <div className="card-header">
              <h6>Course Performance</h6>
            </div>
            <div className="card-body">
              {stats.courseDetails.length === 0 ? (
                <p className="text-muted">No course data available.</p>
              ) : (
                <div className="table-responsive">
                  <table className="table table-striped">
                    <thead>
                      <tr>
                        <th>Course</th>
                        <th>Lecturer</th>
                        <th>Total Reports</th>
                        <th>Avg Rating</th>
                        <th>Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {stats.courseDetails.map((course, index) => (
                        <tr key={index}>
                          <td>{course.course_name} ({course.course_code})</td>
                          <td>{course.lecturer_name || 'Not assigned'}</td>
                          <td>{course.total_reports}</td>
                          <td>
                            {course.avg_rating ? (
                              <span className="badge bg-info">{parseFloat(course.avg_rating).toFixed(1)}/5</span>
                            ) : (
                              <span className="text-muted">No ratings</span>
                            )}
                          </td>
                          <td>
                            {course.lecturer_name ? (
                              <span className="badge bg-success">Assigned</span>
                            ) : (
                              <span className="badge bg-warning">Unassigned</span>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
