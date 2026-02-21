import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './LoginPage.css';

const captchaText = 'CROP23'; // Static for demo, replace with dynamic if needed

const LoginPage = () => {
  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [captcha, setCaptcha] = React.useState('');
  const [error, setError] = React.useState('');
  const navigate = useNavigate();
 
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email || !password || !captcha) {
      setError('Please fill in all fields.');
      return;
    }
    if (captcha !== captchaText) {
      setError('Captcha is incorrect.');
      return;
    }
    setError('');
    // Save login state
    localStorage.setItem('isLoggedIn', 'true');
    localStorage.setItem('userEmail', email);
    // Redirect to dashboard
    navigate('/dashboard');
  };

  return (
    <div className="login-split-bg">
      <div className="login-split-container">
        <div className="login-split-left">
          <div className="login-split-logo">
            <svg width="80" height="80" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="40" cy="40" r="38" fill="#e0eafc" stroke="#3182ce" strokeWidth="4"/>
              <path d="M40 20c-8 0-14 6-14 14 0 8 6 14 14 14s14-6 14-14c0-8-6-14-14-14z" fill="#3182ce" opacity="0.2"/>
              <path d="M40 34c-6 0-10 4-10 10s4 10 10 10 10-4 10-10-4-10-10-10z" fill="#3182ce" opacity="0.3"/>
            </svg>
          </div>
          <h2 className="login-split-title">Crop Management System</h2>
          <p className="login-split-desc">
            Welcome back! Please login to access your dashboard and start managing crops, predictions, and data efficiently.
          </p>
        </div>
        <div className="login-split-right">
          <div className="login-title">Login</div>
          <form className="login-form" onSubmit={handleSubmit}>
            <label className="login-label" htmlFor="email">Email address</label>
            <input
              className="login-input"
              type="email"
              id="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="you@example.com"
              autoComplete="email"
            />
            <label className="login-label" htmlFor="password">Password</label>
            <input
              className="login-input"
              type="password"
              id="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder="Enter your password"
              autoComplete="current-password"
            />
            <div className="login-forgot-block">
              <Link className="login-link" to="/forgot-password">Forgot Password?</Link>
            </div>
            <div className="login-captcha-block">
              <label className="login-label" htmlFor="captcha">Captcha <span style={{color:'red'}}>*</span></label>
              <div className="login-captcha-img">
                <span className="login-captcha-text">{captchaText}</span>
              </div>
              <div className="login-captcha-instruction">Type the text displayed above:</div>
              <input
                className="login-input"
                type="text"
                id="captcha"
                value={captcha}
                onChange={e => setCaptcha(e.target.value)}
                placeholder="Enter CAPTCHA"
                autoComplete="off"
              />
            </div>
            {error && <div className="login-error">{error}</div>}
            <button className="login-btn" type="submit">Login</button>
          </form>
          <div className="login-links">
            <span>Don't have an account? <Link className="login-link" to="/signup">Sign Up</Link></span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
