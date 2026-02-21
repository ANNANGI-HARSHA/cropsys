import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './SignupPage.css';

const SignupPage = () => {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirm: ''
  });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = e => {
    e.preventDefault();
    if (!form.name || !form.email || !form.phone || !form.password || !form.confirm) {
      setError('Please fill in all fields.');
      return;
    }
    if (form.password !== form.confirm) {
      setError('Passwords do not match.');
      return;
    }
    setError('');
    navigate('/login');
  };

  return (
    <div className="signup-bg">
      <div className="signup-container">
        <div className="signup-logo">
          <svg width="70" height="70" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="40" cy="40" r="38" fill="#e0eafc" stroke="#3182ce" strokeWidth="4"/>
            <path d="M40 20c-8 0-14 6-14 14 0 8 6 14 14 14s14-6 14-14c0-8-6-14-14-14z" fill="#3182ce" opacity="0.2"/>
            <path d="M40 34c-6 0-10 4-10 10s4 10 10 10 10-4 10-10-4-10-10-10z" fill="#3182ce" opacity="0.3"/>
          </svg>
        </div>
        <h2 className="signup-title">Sign Up</h2>
        <p className="signup-desc">Create your account to access crop prediction, recommendations, and more.</p>
        <form className="signup-form" onSubmit={handleSubmit}>
          <label className="signup-label" htmlFor="name">Name</label>
          <input className="signup-input" type="text" id="name" name="name" value={form.name} onChange={handleChange} placeholder="Your Name" />
          <label className="signup-label" htmlFor="email">Email</label>
          <input className="signup-input" type="email" id="email" name="email" value={form.email} onChange={handleChange} placeholder="you@example.com" />
          <label className="signup-label" htmlFor="phone">Phone Number</label>
          <input className="signup-input" type="tel" id="phone" name="phone" value={form.phone} onChange={handleChange} placeholder="1234567890" />
          <label className="signup-label" htmlFor="password">Password</label>
          <input className="signup-input" type="password" id="password" name="password" value={form.password} onChange={handleChange} placeholder="Create password" />
          <label className="signup-label" htmlFor="confirm">Confirm Password</label>
          <input className="signup-input" type="password" id="confirm" name="confirm" value={form.confirm} onChange={handleChange} placeholder="Confirm password" />
          {error && <div className="signup-error">{error}</div>}
          <button className="signup-btn" type="submit">Sign Up</button>
        </form>
        <div className="signup-links">
          <span>Already have an account? <Link className="signup-link" to="/login">Login</Link></span>
        </div>
      </div>
    </div>
  );
};

export default SignupPage;
