import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Login(){
  const [username,setUsername] = useState('');
  const [password,setPassword] = useState('');
  const [message,setMessage] = useState('');
  const navigate = useNavigate();

  async function handleLogin(e){
    e.preventDefault();
    try{
      const res = await fetch('/api/login', {
        method:'POST',
        headers:{'Content-Type':'application/json'},
        body: JSON.stringify({ username, password })
      });
      const j = await res.json();
      if(res.ok && j.token){
        localStorage.setItem('token', j.token);
        localStorage.setItem('role', j.role || '');
        navigate('/dashboard');
      } else {
        setMessage(j.error || 'Login failed');
      }
    }catch(err){
      setMessage('Error connecting to server');
    }
  }

  return (
    <div className="card p-3">
      <h5>Login</h5>
      <form onSubmit={handleLogin}>
        <input className="form-control mb-2" placeholder="Username" value={username} onChange={e=>setUsername(e.target.value)} required/>
        <input type="password" className="form-control mb-2" placeholder="Password" value={password} onChange={e=>setPassword(e.target.value)} required/>
        <button className="btn btn-primary">Login</button>
      </form>
      {message && <div className="text-danger mt-2">{message}</div>}
    </div>
  );
}