import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Register(){
  const [form,setForm] = useState({ username:'', full_name:'', password:'', role:'student', stream:''});
  const [message,setMessage] = useState('');
  const navigate = useNavigate();

  function update(e){ setForm({...form, [e.target.name]: e.target.value}); }

  async function handleRegister(e){
    e.preventDefault();
    const res = await fetch('/api/register', {
      method:'POST',
      headers:{'Content-Type':'application/json'},
      body: JSON.stringify(form)
    });
    const j = await res.json();
    if(res.ok && j.token){
      localStorage.setItem('token', j.token);
      localStorage.setItem('role', j.role || form.role);
      navigate('/dashboard');
    } else {
      setMessage(j.error || 'Registration failed');
    }
  }

  return (
    <div className="card p-3">
      <h5>Register</h5>
      <form onSubmit={handleRegister}>
        <input name="username" className="form-control mb-2" placeholder="Username" value={form.username} onChange={update} required/>
        <input name="full_name" className="form-control mb-2" placeholder="Full name" value={form.full_name} onChange={update} required/>
        <input type="password" name="password" className="form-control mb-2" placeholder="Password" value={form.password} onChange={update} required/>
        <select name="role" value={form.role} onChange={update} className="form-control mb-2">
          <option value="student">Student</option>
          <option value="lecturer">Lecturer</option>
          <option value="prl">Principal Lecturer</option>
          <option value="pl">Program Leader</option>
        </select>
        <input name="stream" className="form-control mb-2" placeholder="Stream (optional)" value={form.stream} onChange={update}/>
        <button className="btn btn-primary">Register</button>
      </form>
      {message && <div className="text-danger mt-2">{message}</div>}
    </div>
  );
}