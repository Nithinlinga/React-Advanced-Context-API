import React from "react";
import { useState } from "react";
 
const Interaction = ({ onSubmit }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
 
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email || !password)  { setError('Email and password are required');   return; }
    if (!email.includes('@')) { setError('Please enter a valid email');  return;  }
    setError('');
    alert({ email, password });
  };
  return (
    <form onSubmit={handleSubmit} noValidate>
      <div>
        <label htmlFor="email">Email</label>
        <input type="email" id="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
      </div>
      <div>
        <label htmlFor="password">Password</label>
        <input type="password" id="password" value={password} onChange={(e) => setPassword(e.target.value)} required/>
      </div>
      {error && <p>{error}</p>}
      <button type="submit">Submit</button>
    </form>
  );
};
export default Interaction;