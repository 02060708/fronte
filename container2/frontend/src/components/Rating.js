import React, { useState, useEffect } from 'react';

export default function Rating() {
  const [lecturers, setLecturers] = useState([]);
  const [classes, setClasses] = useState([]);
  const [message, setMessage] = useState('');
  const token = localStorage.getItem('token');
  const role = localStorage.getItem('role'); // student, lecturer, pl, prl

  // Initial rating state depending on role
  const initialRating = (role === 'student')
    ? { target_id: '', target_type: 'lecturer', arrival_time: 5, english_speaking: 5, concept_clarification: 5, assignment_breakdown: 5, consultation_availability: 5, comment: '' }
    : { target_id: '', target_type: 'class', class_interaction: 5, concept_grasping: 5, attendance: 5, behaviour: 5, comment: '' };

  const [rating, setRating] = useState(initialRating);

  useEffect(() => {
    if (role === 'student') loadLecturers();
    if (role === 'lecturer' || role === 'pl' || role === 'prl') loadClasses();
  }, []);

  async function loadLecturers() {
    const res = await fetch('/api/users?role=lecturer', { headers: { 'Authorization': 'Bearer ' + token } });
    if (res.ok) setLecturers(await res.json());
  }

  async function loadClasses() {
    const res = await fetch('/api/classes', { headers: { 'Authorization': 'Bearer ' + token } });
    if (res.ok) setClasses(await res.json());
  }

  async function submit(e) {
    e.preventDefault();
    const res = await fetch('/api/ratings', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + token },
      body: JSON.stringify(rating)
    });
    if (res.ok) {
      setMessage('Rating submitted successfully');
      setRating(initialRating);
    } else {
      setMessage('Error submitting rating');
    }
  }

  // Check if current user is a lecturer or PL/PRL
  const canRateClass = role === 'lecturer' || role === 'pl' || role === 'prl';

  return (
    <div className="card p-3 mb-3">
      <h5>{role === 'student' ? 'Rate a Lecturer' : 'Rate a Class'}</h5>
      <form onSubmit={submit}>
        {/* Target selection */}
        <select
          className="form-control mb-2"
          value={rating.target_id}
          onChange={e => setRating({ ...rating, target_id: e.target.value })}
        >
          <option value="">{role === 'student' ? 'Select Lecturer' : 'Select Class'}</option>
          {(role === 'student' ? lecturers : classes).map(item => (
            <option key={item.id} value={item.id}>{role === 'student' ? item.full_name : item.name}</option>
          ))}
        </select>

        {/* Student rating fields */}
        {role === 'student' && (
          <>
            <label>Arrival Time</label>
            <input type="number" min="1" max="5" className="form-control mb-2"
              value={rating.arrival_time}
              onChange={e => setRating({ ...rating, arrival_time: Number(e.target.value) })} />

            <label>English Speaking</label>
            <input type="number" min="1" max="5" className="form-control mb-2"
              value={rating.english_speaking}
              onChange={e => setRating({ ...rating, english_speaking: Number(e.target.value) })} />

            <label>Concept Clarification</label>
            <input type="number" min="1" max="5" className="form-control mb-2"
              value={rating.concept_clarification}
              onChange={e => setRating({ ...rating, concept_clarification: Number(e.target.value) })} />

            <label>Assignment Breakdown</label>
            <input type="number" min="1" max="5" className="form-control mb-2"
              value={rating.assignment_breakdown}
              onChange={e => setRating({ ...rating, assignment_breakdown: Number(e.target.value) })} />

            <label>Consultation Availability</label>
            <input type="number" min="1" max="5" className="form-control mb-2"
              value={rating.consultation_availability}
              onChange={e => setRating({ ...rating, consultation_availability: Number(e.target.value) })} />
          </>
        )}

        {/* Lecturer/PL/PRL rating fields */}
        {canRateClass && (
          <>
            <label>Class Interaction</label>
            <input type="number" min="1" max="5" className="form-control mb-2"
              value={rating.class_interaction}
              onChange={e => setRating({ ...rating, class_interaction: Number(e.target.value) })} />

            <label>Concept Grasping</label>
            <input type="number" min="1" max="5" className="form-control mb-2"
              value={rating.concept_grasping}
              onChange={e => setRating({ ...rating, concept_grasping: Number(e.target.value) })} />

            <label>Attendance</label>
            <input type="number" min="1" max="5" className="form-control mb-2"
              value={rating.attendance}
              onChange={e => setRating({ ...rating, attendance: Number(e.target.value) })} />

            <label>Behaviour</label>
            <input type="number" min="1" max="5" className="form-control mb-2"
              value={rating.behaviour}
              onChange={e => setRating({ ...rating, behaviour: Number(e.target.value) })} />
          </>
        )}

        {/* Comment */}
        <label>Comment</label>
        <textarea className="form-control mb-2" value={rating.comment} onChange={e => setRating({ ...rating, comment: e.target.value })} />

        <button className="btn btn-primary mt-2" type="submit">Submit Rating</button>
      </form>

      {message && <div className="text-success mt-2">{message}</div>}
    </div>
  );
}
