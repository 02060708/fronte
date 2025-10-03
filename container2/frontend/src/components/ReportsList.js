import React, { useState, useEffect } from 'react';

export default function ReportsList(){
  const [reports,setReports]=useState([]);
  const [q,setQ]=useState('');
  const token = localStorage.getItem('token');

  async function load(){
    const res = await fetch('/api/reports?q='+encodeURIComponent(q), { headers: { 'Authorization':'Bearer '+token }});
    if(res.ok) setReports(await res.json());
  }

  useEffect(()=>{ load(); },[]);

  function search(e){ e.preventDefault(); load(); }
  function exportExcel(){ window.open('/api/reports/export?q='+encodeURIComponent(q)); }

  return (
    <div className="card p-3 mb-3">
      <h5>Reports</h5>
      <form onSubmit={search} className="d-flex mb-2">
        <input className="form-control me-2" placeholder="Search" value={q} onChange={e=>setQ(e.target.value)}/>
        <button className="btn btn-secondary">Search</button>
      </form>
      <button className="btn btn-outline-success mb-2" onClick={exportExcel}>Download Excel</button>
      {reports.map(r=> <div key={r.id} className="border p-2 mb-2"><b>{r.course_name}</b> | {r.topic_taught} | Lecturer: {r.lecturer_name} | Present: {r.actual_students_present}/{r.total_registered_students}</div>)}
    </div>
  );
}