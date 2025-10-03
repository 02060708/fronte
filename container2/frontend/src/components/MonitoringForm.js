import React, { useState } from "react";
import "../App.css";

export default function MonitoringForm({ role }) {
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
    missedReason: ""
  });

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

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    alert("Monitoring form submitted!");
  };

  // Determine if a field is editable
  const isEditable = (fieldName) => {
    if (role === "lecturer") return true;
    if (
      role === "student" &&
      ["repName", "repNumber", "signature"].includes(fieldName)
    )
      return true;
    return false; // PL / PRL read-only
  };

  return (
    <div className="card monitoring-form">
      <h2>Content Delivery Monitoring Form</h2>

      <form onSubmit={handleSubmit}>
        {/* General fields for all roles */}
        <div className="form-section">
          <label>Faculty:</label>
          <input
            name="faculty"
            value={formData.faculty}
            onChange={handleChange}
            readOnly={!isEditable("faculty")}
          />
        </div>

        <div className="form-section">
          <label>Week:</label>
          <input
            name="week"
            value={formData.week}
            onChange={handleChange}
            readOnly={!isEditable("week")}
          />
        </div>

        <div className="form-section">
          <label>Class Name:</label>
          <input
            name="className"
            value={formData.className}
            onChange={handleChange}
            readOnly={!isEditable("className")}
          />
        </div>

        <div className="form-section">
          <label>Course Name:</label>
          <input
            name="courseName"
            value={formData.courseName}
            onChange={handleChange}
            readOnly={!isEditable("courseName")}
          />
        </div>

        <div className="form-section">
          <label>Course Code:</label>
          <input
            name="courseCode"
            value={formData.courseCode}
            onChange={handleChange}
            readOnly={!isEditable("courseCode")}
          />
        </div>

        <div className="form-section">
          <label>Lecturer:</label>
          <input
            name="lecturer"
            value={formData.lecturer}
            onChange={handleChange}
            readOnly={!isEditable("lecturer")}
          />
        </div>

        <div className="form-section">
          <label>Date:</label>
          <input
            name="date"
            value={formData.date}
            onChange={handleChange}
            readOnly={!isEditable("date")}
          />
        </div>

        <div className="form-section">
          <label>Venue:</label>
          <input
            name="venue"
            value={formData.venue}
            onChange={handleChange}
            readOnly={!isEditable("venue")}
          />
        </div>

        <div className="form-section">
          <label>Scheduled Time:</label>
          <input
            name="scheduledTime"
            value={formData.scheduledTime}
            readOnly
          />
        </div>

        <div className="form-section">
          <label>Actual Time:</label>
          <input
            name="actualTime"
            value={formData.actualTime}
            onChange={handleChange}
            readOnly={!isEditable("actualTime")}
          />
        </div>

        <div className="form-section">
          <label>Actual Students:</label>
          <input
            name="actualStudents"
            value={formData.actualStudents}
            onChange={handleChange}
            readOnly={!isEditable("actualStudents")}
          />
        </div>

        <div className="form-section">
          <label>Expected Students:</label>
          <input
            name="expectedStudents"
            value={formData.expectedStudents}
            onChange={handleChange}
            readOnly={!isEditable("expectedStudents")}
          />
        </div>

        {/* Content Delivered */}
        <div className="form-section">
          <label>Content Delivered:</label>
          {formData.content.map((c, i) => (
            <input
              key={i}
              value={c}
              onChange={(e) => handleContentChange(i, e.target.value)}
              placeholder={`Topic ${i + 1}`}
              readOnly={!isEditable("content")}
            />
          ))}
          {isEditable("content") && (
            <button type="button" onClick={addContentField}>
              + Add Topic
            </button>
          )}
        </div>

        <div className="form-section">
          <label>Reason if Missed:</label>
          <textarea
            name="missedReason"
            value={formData.missedReason}
            onChange={handleChange}
            readOnly={!isEditable("missedReason")}
          />
        </div>

        {/* Student-specific fields */}
        {role === "student" && (
          <div className="form-section">
            <label>Class Representative Name:</label>
            <input
              name="repName"
              value={formData.repName}
              onChange={handleChange}
              placeholder="Enter your name"
            />

            <label>Class Representative Student Number:</label>
            <input
              name="repNumber"
              value={formData.repNumber}
              onChange={handleChange}
              placeholder="Enter your student number"
            />

            <label>Signature:</label>
            <input
              type="text"
              name="signature"
              placeholder="Sign here"
            />
          </div>
        )}

        {/* PL / PRL viewing mode */}
        {(role === "pl" || role === "prl") && (
          <p><i>Viewing mode only. Fields are read-only.</i></p>
        )}

        {/* Submit button only for Lecturer and Student */}
        {(role === "lecturer" || role === "student") && (
          <button type="submit">Submit</button>
        )}
      </form>
    </div>
  );
}
