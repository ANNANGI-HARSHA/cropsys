import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaCommentDots, FaUser, FaChevronDown } from 'react-icons/fa';
import Logo from '../../assets/logo.png';
import './Navbar.css';

const Navbar = () => {
  const [showAccountMenu, setShowAccountMenu] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    // Check login status from localStorage
    const loggedIn = localStorage.getItem('isLoggedIn') === 'true';
    setIsLoggedIn(loggedIn);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('userEmail');
    setIsLoggedIn(false);
    setShowAccountMenu(false);
    navigate('/');
  };

  return (
    <nav className="navbar">
      <div className="navbar-left">
        <div className="navbar-logo">
          <img src={Logo} alt="Crop System Logo" className="navbar-logo-img" />
        </div>
        <div className="navbar-title-block">
          <span className="navbar-title">Crop Management</span>
          <span className="navbar-title">System</span>
        </div>
      </div>
      <div className="navbar-right">
        <ul className="navbar-links">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/statistical-data">Data</Link></li>
          <li><Link to="/new-crop-prediction">New Crop</Link></li>
          <li><Link to="/drone-analysis" className="drone-ai-link">🚁 Drone AI</Link></li>
          <li>
            <Link to="/feedback" className="feedback-link">
              <FaCommentDots size={18} /> Feedback
            </Link>
          </li>
          <li className="account-dropdown">
            <button 
              className="account-btn"
              onClick={() => setShowAccountMenu(!showAccountMenu)}
            >
              <FaUser size={16} /> Account <FaChevronDown size={12} />
            </button>
            {showAccountMenu && (
              <div className="dropdown-menu">
                {isLoggedIn ? (
                  <>
                    <Link to="/dashboard" onClick={() => setShowAccountMenu(false)}>📊 Dashboard</Link>
                    <Link to="/profile" onClick={() => setShowAccountMenu(false)}>👤 Profile</Link>
                    <button onClick={handleLogout}>🚪 Logout</button>
                  </>
                ) : (
                  <>
                    <Link to="/login" onClick={() => setShowAccountMenu(false)}>🔑 Login</Link>
                    <Link to="/signup" onClick={() => setShowAccountMenu(false)}>📝 Sign Up</Link>
                  </>
                )}
              </div>
            )}
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
