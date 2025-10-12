import React, { useState, useEffect } from "react";
import "../App.css";

export default function MonitoringForm() {
  const [userRole, setUserRole] = useState('');
  const [userStream, setUserStream] = useState('');
  const [isClassRep, setIsClassRep] = useState(false);
  
  const [formData, setFormData] = useState({
    faculty: "FICT",
    week: "6",
    className: "BSCBIT Y3S1",
    courseName: "Web Application Dev",
    courseCode: "BIWA2110",
    lecturer: "Mr. Molaoa",
    date: "04 Sep 2025",
    venue: "MM2",
    scheduledTime: "10:30 - 14:30",
    actualTime: "10:30 - 14:30",
    actualStudents: "",
    expectedStudents: "",
    repName: "",
    repNumber: "",
    content: ["Topic 1"],
    missedReason: "",
    signature: "",
    status: "draft" // draft, submitted, reviewed
  });

  // Get user role from token
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      try {
        const payload = JSON.parse(atob(token.split('.')[1]));
        setUserRole(payload.role);
        setUserStream(payload.stream);
        
        // For demo purposes, randomly set if student is class rep
        // In real app, this would come from user profile or database
        if (payload.role === 'student') {
          setIsClassRep(Math.random() > 0.5); // 50% chance for demo
        }
      } catch (err) {
        console.error("Error parsing token:", err);
      }
    }
  }, []);

  // General input handler
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  // Content topic handler
  const handleContentChange = (index, value) => {
    const newContent = [...formData.content];
    newContent[index] = value;
    setFormData({ ...formData, content: newContent });
  };

  const addContentField = () => {
    setFormData({ ...formData, content: [...formData.content, ""] });
  };

  const removeContentField = (index) => {
    const newContent = formData.content.filter((_, i) => i !== index);
    setFormData({ ...formData, content: newContent });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validate required fields based on role
    if (userRole === 'lecturer') {
      if (!formData.actualStudents || !formData.expectedStudents || !formData.actualTime) {
        alert("Please fill in all required fields: Actual Students, Expected Students, and Actual Time");
        return;
      }
    }
    
    if (userRole === 'student' && isClassRep) {
      if (!formData.repName || !formData.repNumber || !formData.signature) {
        alert("Please fill in Class Representative details and signature");
        return;
      }
    }

    console.log("Form submitted:", formData);
    alert("Monitoring form submitted successfully!");
    
    // Reset form or update status
    setFormData(prev => ({ ...prev, status: "submitted" }));
  };

  // Determine field permissions based on role
  const getFieldPermissions = (fieldName) => {
    const permissions = {
      // Lecturer can edit most fields
      lecturer: {
        faculty: true, week: true, className: true, courseName: true, 
        courseCode: true, lecturer: true, date: true, venue: true,
        scheduledTime: false, actualTime: true, actualStudents: true,
        expectedStudents: true, content: true, missedReason: true,
        repName: false, repNumber: false, signature: false
      },
      // Student (Class Rep) can only edit rep fields
      student: {
        faculty: false, week: false, className: false, courseName: false,
        courseCode: false, lecturer: false, date: false, venue: false,
        scheduledTime: false, actualTime: false, actualStudents: false,
        expectedStudents: false, content: false, missedReason: false,
        repName: isClassRep, repNumber: isClassRep, signature: isClassRep
      },
      // PL can edit all fields (supervisor role)
      pl: {
        faculty: true, week: true, className: true, courseName: true,
        courseCode: true, lecturer: true, date: true, venue: true,
        scheduledTime: true, actualTime: true, actualStudents: true,
        expectedStudents: true, content: true, missedReason: true,
        repName: true, repNumber: true, signature: true
      },
      // PRL can edit all fields (reviewer role)
      prl: {
        faculty: true, week: true, className: true, courseName: true,
        courseCode: true, lecturer: true, date: true, venue: true,
        scheduledTime: true, actualTime: true, actualStudents: true,
        expectedStudents: true, content: true, missedReason: true,
        repName: true, repNumber: true, signature: true
      }
    };

    return permissions[userRole]?.[fieldName] || false;
  };

  // Check if user can submit form
  const canSubmit = () => {
    switch (userRole) {
      case 'lecturer':
        return formData.actualStudents && formData.expectedStudents && formData.actualTime;
      case 'student':
        return isClassRep && formData.repName && formData.repNumber && formData.signature;
      case 'pl':
      case 'prl':
        return true; // PL/PRL can always submit
      default:
        return false;
    }
  };

  if (!userRole) {
    return <div>Loading...</div>;
  }

  return (
    <div className="card monitoring-form">
      <div className="card-header d-flex justify-content-between align-items-center">
        <h2>Content Delivery Monitoring Form</h2>
        <div>
          <span className="badge bg-primary me-2">{userRole.toUpperCase()}</span>
          {userStream && <span className="badge bg-secondary">{userStream}</span>}
          {userRole === 'student' && (
            <span className="badge bg-info ms-2">
              {isClassRep ? 'Class Representative' : 'Student'}
            </span>
          )}
        </div>
      </div>

      <div className="card-body">
        <form onSubmit={handleSubmit}>
          {/* General Information Section */}
          <div className="form-section card mb-3">
            <div className="card-header">
              <h5>General Information</h5>
            </div>
            <div className="card-body">
              <div className="row">
                <div className="col-md-6 mb-3">
                  <label className="form-label">Faculty *</label>
                  <input
                    className="form-control"
                    name="faculty"
                    value={formData.faculty}
                    onChange={handleChange}
                    readOnly={!getFieldPermissions("faculty")}
                  />
                </div>

                <div className="col-md-6 mb-3">
                  <label className="form-label">Week *</label>
                  <input
                    className="form-control"
                    name="week"
                    value={formData.week}
                    onChange={handleChange}
                    readOnly={!getFieldPermissions("week")}
                  />
                </div>
              </div>

              <div className="row">
                <div className="col-md-6 mb-3">
                  <label className="form-label">Class Name *</label>
                  <input
                    className="form-control"
                    name="className"
                    value={formData.className}
                    onChange={handleChange}
                    readOnly={!getFieldPermissions("className")}
                  />
                </div>

                <div className="col-md-6 mb-3">
                  <label className="form-label">Course Name *</label>
                  <input
                    className="form-control"
                    name="courseName"
                    value={formData.courseName}
                    onChange={handleChange}
                    readOnly={!getFieldPermissions("courseName")}
                  />
                </div>
              </div>

              <div className="row">
                <div className="col-md-6 mb-3">
                  <label className="form-label">Course Code *</label>
                  <input
                    className="form-control"
                    name="courseCode"
                    value={formData.courseCode}
                    onChange={handleChange}
                    readOnly={!getFieldPermissions("courseCode")}
                  />
                </div>

                <div className="col-md-6 mb-3">
                  <label className="form-label">Lecturer *</label>
                  <input
                    className="form-control"
                    name="lecturer"
                    value={formData.lecturer}
                    onChange={handleChange}
                    readOnly={!getFieldPermissions("lecturer")}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Schedule & Attendance Section */}
          <div className="form-section card mb-3">
            <div className="card-header">
              <h5>Schedule & Attendance</h5>
            </div>
            <div className="card-body">
              <div className="row">
                <div className="col-md-4 mb-3">
                  <label className="form-label">Date *</label>
                  <input
                    className="form-control"
                    name="date"
                    value={formData.date}
                    onChange={handleChange}
                    readOnly={!getFieldPermissions("date")}
                  />
                </div>

                <div className="col-md-4 mb-3">
                  <label className="form-label">Venue *</label>
                  <input
                    className="form-control"
                    name="venue"
                    value={formData.venue}
                    onChange={handleChange}
                    readOnly={!getFieldPermissions("venue")}
                  />
                </div>

                <div className="col-md-4 mb-3">
                  <label className="form-label">Scheduled Time</label>
                  <input
                    className="form-control"
                    name="scheduledTime"
                    value={formData.scheduledTime}
                    readOnly
                  />
                </div>
              </div>

              <div className="row">
                <div className="col-md-4 mb-3">
                  <label className="form-label">Actual Time *</label>
                  <input
                    className="form-control"
                    name="actualTime"
                    value={formData.actualTime}
                    onChange={handleChange}
                    readOnly={!getFieldPermissions("actualTime")}
                    placeholder="e.g., 10:30 - 14:30"
                  />
                </div>

                <div className="col-md-4 mb-3">
                  <label className="form-label">Actual Students Present *</label>
                  <input
                    type="number"
                    className="form-control"
                    name="actualStudents"
                    value={formData.actualStudents}
                    onChange={handleChange}
                    readOnly={!getFieldPermissions("actualStudents")}
                    placeholder="Enter number"
                  />
                </div>

                <div className="col-md-4 mb-3">
                  <label className="form-label">Expected Students *</label>
                  <input
                    type="number"
                    className="form-control"
                    name="expectedStudents"
                    value={formData.expectedStudents}
                    onChange={handleChange}
                    readOnly={!getFieldPermissions("expectedStudents")}
                    placeholder="Enter number"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Content Delivered Section */}
          <div className="form-section card mb-3">
            <div className="card-header d-flex justify-content-between align-items-center">
              <h5>Content Delivered</h5>
              {getFieldPermissions("content") && (
                <button 
                  type="button" 
                  className="btn btn-sm btn-primary"
                  onClick={addContentField}
                >
                  + Add Topic
                </button>
              )}
            </div>
            <div className="card-body">
              {formData.content.map((topic, index) => (
                <div key={index} className="input-group mb-2">
                  <input
                    className="form-control"
                    value={topic}
                    onChange={(e) => handleContentChange(index, e.target.value)}
                    placeholder={`Topic ${index + 1}`}
                    readOnly={!getFieldPermissions("content")}
                  />
                  {getFieldPermissions("content") && formData.content.length > 1 && (
                    <button 
                      type="button"
                      className="btn btn-outline-danger"
                      onClick={() => removeContentField(index)}
                    >
                      Remove
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Additional Information */}
          <div className="form-section card mb-3">
            <div className="card-header">
              <h5>Additional Information</h5>
            </div>
            <div className="card-body">
              <div className="mb-3">
                <label className="form-label">Reason if Content Missed</label>
                <textarea
                  className="form-control"
                  name="missedReason"
                  value={formData.missedReason}
                  onChange={handleChange}
                  rows="3"
                  readOnly={!getFieldPermissions("missedReason")}
                  placeholder="Explain any deviations from scheduled content..."
                />
              </div>
            </div>
          </div>

          {/* Class Representative Section - Only for Class Rep or PL/PRL */}
          {(isClassRep || userRole === 'pl' || userRole === 'prl') && (
            <div className="form-section card mb-3">
              <div className="card-header">
                <h5>Class Representative Confirmation</h5>
                {userRole === 'student' && isClassRep && (
                  <small className="text-muted">As Class Representative, please confirm the details</small>
                )}
              </div>
              <div className="card-body">
                <div className="row">
                  <div className="col-md-6 mb-3">
                    <label className="form-label">Class Representative Name *</label>
                    <input
                      className="form-control"
                      name="repName"
                      value={formData.repName}
                      onChange={handleChange}
                      readOnly={!getFieldPermissions("repName")}
                      placeholder="Enter representative name"
                    />
                  </div>

                  <div className="col-md-6 mb-3">
                    <label className="form-label">Student Number *</label>
                    <input
                      className="form-control"
                      name="repNumber"
                      value={formData.repNumber}
                      onChange={handleChange}
                      readOnly={!getFieldPermissions("repNumber")}
                      placeholder="Enter student number"
                    />
                  </div>
                </div>

                <div className="mb-3">
                  <label className="form-label">Signature *</label>
                  <input
                    className="form-control"
                    name="signature"
                    value={formData.signature}
                    onChange={handleChange}
                    readOnly={!getFieldPermissions("signature")}
                    placeholder="Type your full name as signature"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Student View Only Message */}
          {userRole === 'student' && !isClassRep && (
            <div className="alert alert-info">
              <strong>View Only Mode:</strong> You are viewing this monitoring form. 
              Only the Class Representative can submit confirmation details.
            </div>
          )}

          {/* Submit Button */}
          <div className="text-center">
            <button 
              type="submit" 
              className="btn btn-primary btn-lg"
              disabled={!canSubmit()}
            >
              {userRole === 'lecturer' && 'Submit Monitoring Form'}
              {userRole === 'student' && isClassRep && 'Submit Confirmation'}
              {(userRole === 'pl' || userRole === 'prl') && 'Submit Review'}
              {userRole === 'student' && !isClassRep && 'View Only - Cannot Submit'}
            </button>
          </div>

          {/* Status Information */}
          <div className="mt-3 text-center">
            <small className="text-muted">
              Form Status: <span className="badge bg-warning">{formData.status}</span>
            </small>
          </div>
        </form>
      </div>
    </div>
  );
}
