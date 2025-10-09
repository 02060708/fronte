import React, { useState, useEffect } from 'react';

export default function LecturerForm(){
  const [form,setForm] = useState({
    faculty_id:'', course_id:'', class_id:'', week_of_reporting:'', lecture_date:'', topic_taught:'', learning_outcomes:'', recommendations:'', actual_students_present:0, total_registered_students:0, venue:'', scheduled_time:''
  });
  const [faculties,setFaculties]=useState([]);
  const [courses,setCourses]=useState([]);
  const [classes,setClasses]=useState([]);
  const [message,setMessage]=useState('');
  const token = localStorage.getItem('token');

  useEffect(()=>{ loadFaculties(); },[]);

  async function loadFaculties(){
    const res = await fetch('/api/faculties', { headers: { 'Authorization':'Bearer '+token } });
    if(res.ok) setFaculties(await res.json());
  }
  async function loadCourses(facultyId){
    const res = await fetch('/api/courses?faculty_id='+facultyId, { headers: { 'Authorization':'Bearer '+token } });
    if(res.ok) setCourses(await res.json());
  }
  async function loadClasses(courseId){
    const res = await fetch('/api/classes?course_id='+courseId, { headers: { 'Authorization':'Bearer '+token } });
    if(res.ok) setClasses(await res.json());
  }

  function update(e){ const {name,value} = e.target; setForm(prev=>({...prev,[name]:value})); }
  function onFacultyChange(e){ const fid = e.target.value; setForm({...form,faculty_id:fid,course_id:'',class_id:''}); loadCourses(fid); }
  function onCourseChange(e){ const cid = e.target.value; setForm({...form,course_id:cid,class_id:''}); loadClasses(cid); }

  async function submit(e){
    e.preventDefault();
    const res = await fetch('/api/reports', {
      method:'POST',
      headers:{'Content-Type':'application/json','Authorization':'Bearer '+token},
      body: JSON.stringify(form)
    });
    const j = await res.json().catch(()=>null);
    if(res.ok) { setMessage('Report submitted'); setForm({...form, week_of_reporting:'', lecture_date:'', topic_taught:'', learning_outcomes:'', recommendations:'', actual_students_present:0}); }
    else setMessage(j?.error || 'Error');
  }

  return (
    <form onSubmit={submit} className="card p-3 mb-3">
      <h5>Lecturer Reporting Form</h5>
      <select className="form-control mb-2" name="faculty_id" value={form.faculty_id} onChange={onFacultyChange} required>
        <option value="">Select Faculty</option>
        {faculties.map(f=> <option key={f.id} value={f.id}>{f.name}</option>)}
      </select>
      <select className="form-control mb-2" name="course_id" value={form.course_id} onChange={onCourseChange} disabled={!form.faculty_id} required>
        <option value="">Select Course</option>
        {courses.map(c=> <option key={c.id} value={c.id}>{c.name} ({c.code})</option>)}
      </select>
      <select className="form-control mb-2" name="class_id" value={form.class_id} onChange={update} disabled={!form.course_id} required>
        <option value="">Select Class</option>
        {classes.map(cl=> <option key={cl.id} value={cl.id}>{cl.name}</option>)}
      </select>
      <input className="form-control mb-2" name="week_of_reporting" placeholder="Week of Reporting" value={form.week_of_reporting} onChange={update} required/>
      <input className="form-control mb-2" type="date" name="lecture_date" value={form.lecture_date} onChange={update} required/>
      <input className="form-control mb-2" name="topic_taught" placeholder="Topic Taught" value={form.topic_taught} onChange={update} required/>
      <textarea className="form-control mb-2" name="learning_outcomes" placeholder="Learning Outcomes" value={form.learning_outcomes} onChange={update}/>
      <textarea className="form-control mb-2" name="recommendations" placeholder="Recommendations" value={form.recommendations} onChange={update}/>
      <input className="form-control mb-2" type="number" name="actual_students_present" placeholder="Actual Present" value={form.actual_students_present} onChange={update} required/>
      <input className="form-control mb-2" type="number" name="total_registered_students" placeholder="Total Registered" value={form.total_registered_students} onChange={update}/>
      <input className="form-control mb-2" name="venue" placeholder="Venue" value={form.venue} onChange={update}/>
      <input className="form-control mb-2" name="scheduled_time" placeholder="Scheduled Time" value={form.scheduled_time} onChange={update}/>
      <button className="btn btn-primary">Submit</button>
      {message && <div className="text-success mt-2">{message}</div>}
    </form>
  );
}
