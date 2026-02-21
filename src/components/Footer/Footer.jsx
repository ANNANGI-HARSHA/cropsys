import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';


const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-main">
        <div className="footer-section footer-left">
          <h3 className="footer-title">Crop Management System</h3>
          <p className="footer-desc">Efficient crop prediction and data management for modern agriculture.</p>
        </div>
        <div className="footer-section footer-center">
          <h4 className="footer-subtitle">Quick Links</h4>
          <ul className="footer-links">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/statistical-data">Data</Link></li>
            <li><Link to="/new-crop-prediction">New Crop</Link></li>
            <li><Link to="/login">Login</Link></li>
            <li><Link to="/signup">Signup</Link></li>
          </ul>
        </div>
        <div className="footer-section footer-right">
          <h4 className="footer-subtitle">Social Media</h4>
          <div className="footer-social">
            <a href="mailto:info@crop.com" aria-label="Mail" className="footer-social-icon">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M4 4h16v16H4V4zm8 8l8-6H4l8 6zm0 2l-8-6v10h16V8l-8 6z" fill="currentColor"/></svg>
            </a>
            <a href="https://www.linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="footer-social-icon">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M19 3A2 2 0 0 1 21 5v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14zm-9.5 16V10H7v9h2.5zm-1.25-10.25a1.25 1.25 0 1 1 0-2.5 1.25 1.25 0 0 1 0 2.5zM19 19v-4.5c0-2.5-3-2.3-3 0V19H19z" fill="currentColor"/></svg>
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" aria-label="Twitter" className="footer-social-icon">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M22.46 6c-.77.35-1.6.59-2.47.7a4.3 4.3 0 0 0 1.88-2.37c-.83.5-1.75.87-2.72 1.07A4.28 4.28 0 0 0 12 9.5c0 .34.04.67.1.99C8.09 10.36 4.8 8.7 2.67 6.13c-.37.64-.58 1.38-.58 2.17 0 1.5.77 2.83 1.94 3.61-.72-.02-1.4-.22-1.99-.55v.06c0 2.1 1.49 3.85 3.47 4.25-.36.1-.74.16-1.13.16-.28 0-.54-.03-.8-.08.54 1.7 2.12 2.94 3.99 2.97A8.6 8.6 0 0 1 2 19.54a12.13 12.13 0 0 0 6.56 1.92c7.88 0 12.2-6.53 12.2-12.2 0-.19 0-.37-.01-.56A8.7 8.7 0 0 0 24 4.59a8.44 8.44 0 0 1-2.54.7z" fill="currentColor"/></svg>
            </a>
          </div>
          <div className="footer-contact">
            <div><span className="footer-contact-label">Mail:</span> <a href="mailto:info@crop.com">info@crop.com</a></div>
            <div><span className="footer-contact-label">Ph No:</span> <a href="tel:+1234567890">+1 234 567 890</a></div>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        &copy; {new Date().getFullYear()} Crop Management System &mdash; All rights reserved. Some description here.
      </div>
    </footer>
  );
}

export default Footer;