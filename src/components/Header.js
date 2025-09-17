import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import './Header.css';

const Header = () => {
  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="header">
      {/* Main Header Content */}
      <div className="header-content">
        {/* Logo */}
        <div className="header-logo">
          <img 
            src="/assets/logo.png" 
            alt="School of Computational Biology Logo" 
            className="logo-image"
          />
        </div>

        {/* Main Title and Address */}
        <div className="header-text">
          <h1 className="header-title">
            School of Computational Biology
          </h1>
          <p className="header-subtitle">
            University of Hyderabad Campus, Gachibowli, Hyderabad - 500 046
          </p>
        </div>

        {/* University Logo */}
        <div className="header-portrait">
          <img 
            src="/assets/UNIVERSITY_OF_HYDERABAD__logo-removebg-preview.png" 
            alt="University of Hyderabad Logo" 
            className="university-logo"
          />
        </div>
      </div>

      {/* Navigation Bar */}
      <div className="navigation">
        <div className="nav-content">
          <ul className="nav-menu">
            <li className="nav-item">
              <Link to="/" className="nav-link">HOME</Link>
            </li>
            <li className="nav-item dropdown">
              <span className="nav-link has-dropdown">ABOUT SOLS</span>
              <ul className="dropdown-menu">
                <li><Link to="/about" className="dropdown-link">About</Link></li>
                <li><Link to="/vision" className="dropdown-link">Vision</Link></li>
              </ul>
            </li>
            <li className="nav-item">
              <Link to="/publications" className="nav-link">PUBLICATIONS</Link>
            </li>
            <li className="nav-item">
              <Link to="/faculty" className="nav-link has-dropdown">FACULTY</Link>
            </li>
            <li className="nav-item">
              <a href="/academics" className="nav-link has-dropdown">ACADEMICS</a>
            </li>
            <li className="nav-item">
              <Link to="/contact" className="nav-link">CONTACT</Link>
            </li>
            <li className="nav-item admin-login-item">
              {isAuthenticated ? (
                <div className="user-menu">
                  <span className="welcome-text">Welcome, {user?.name}</span>
                  <button onClick={handleLogout} className="logout-btn">
                    LOGOUT
                  </button>
                </div>
              ) : (
                <Link to="/login" className="admin-login-btn">DEPARTMENT LOGIN</Link>
              )}
            </li>
          </ul>
        </div>
      </div>

      {/* Announcement Bar */}
      <div className="announcement-bar">
        <div className="announcement-content">
          <div className="announcement-text">
            School of Life Sciences 25th Anniversary-10-09-2025
            <span className="announcement-separator">||</span>
            15th Life Sciences Olympiad- Click here for Details
            <span className="announcement-separator">|</span>
            Brochure
            <span className="announcement-separator">|</span>
            Procurement of Lab Equipment, Microscopes and Research Tools
          </div>
        </div>
      </div>
    </div>
  );
};

export default Header;
