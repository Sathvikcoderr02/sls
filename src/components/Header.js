import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { FaBars, FaTimes } from 'react-icons/fa';
import './Header.css';

const Header = () => {
  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth <= 768;
      setIsMobile(mobile);
      if (!mobile) {
        setIsMobileMenuOpen(false);
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/');
    if (isMobile) setIsMobileMenuOpen(false);
  };

  const toggleMobileMenu = () => {
    const newState = !isMobileMenuOpen;
    setIsMobileMenuOpen(newState);
    // Toggle body class to prevent scrolling when menu is open
    if (newState) {
      document.body.classList.add('menu-open');
    } else {
      document.body.classList.remove('menu-open');
    }
  };

  const closeMobileMenu = () => {
    if (isMobile) {
      setIsMobileMenuOpen(false);
      document.body.classList.remove('menu-open');
    }
  };

  return (
    <div className="header">
      {/* Mobile Menu Button - Only visible on mobile */}
      {isMobile && (
        <button 
          className="mobile-menu-btn" 
          onClick={toggleMobileMenu}
          aria-label="Toggle menu"
          aria-expanded={isMobileMenuOpen}
        >
          {isMobileMenuOpen ? <FaTimes /> : <FaBars />}
        </button>
      )}

      {/* Main Header Content */}
      <div className="header-content">
        {/* Logo - Hidden on mobile */}
        <div className="header-logo mobile-hidden">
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

        {/* University Logo - Hidden on mobile */}
        <div className="header-portrait mobile-hidden">
          <img 
            src="/assets/UNIVERSITY_OF_HYDERABAD__logo-removebg-preview.png" 
            alt="University of Hyderabad Logo" 
            className="university-logo"
          />
        </div>
      </div>

      {/* Navigation Bar */}
      <div className={`navigation ${isMobileMenuOpen ? 'mobile-open' : ''}`}>
        <div className="nav-content">
          <ul className="nav-menu">
            <li className="nav-item" onClick={closeMobileMenu}>
              <Link to="/" className="nav-link">HOME</Link>
            </li>
            <li 
              className="nav-item dropdown" 
              onClick={(e) => isMobile && e.stopPropagation()}
            >
              <span 
                className="nav-link has-dropdown"
                onClick={() => isMobile && document.querySelector('.dropdown-menu').classList.toggle('show')}
              >
                ABOUT SOLS
              </span>
              <ul className="dropdown-menu">
                <li onClick={closeMobileMenu}><Link to="/about" className="dropdown-link">About</Link></li>
                <li onClick={closeMobileMenu}><Link to="/vision" className="dropdown-link">Vision</Link></li>
                <li onClick={closeMobileMenu}><Link to="/events" className="dropdown-link">Events</Link></li>
              </ul>
            </li>
            <li className="nav-item" onClick={closeMobileMenu}>
              <Link to="/publications" className="nav-link">PUBLICATIONS</Link>
            </li>
            <li className="nav-item" onClick={closeMobileMenu}>
              <Link to="/faculty" className="nav-link">FACULTY</Link>
            </li>
            <li className="nav-item" onClick={closeMobileMenu}>
              <a href="/academics" className="nav-link">ACADEMICS</a>
            </li>
            <li className="nav-item" onClick={closeMobileMenu}>
              <Link to="/contact" className="nav-link">CONTACT</Link>
            </li>
            <li className="nav-item admin-login-item" onClick={closeMobileMenu}>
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

      {/* Announcement Bar - Hidden on mobile */}
      <div className="announcement-bar mobile-hidden">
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
