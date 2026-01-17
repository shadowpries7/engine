import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Navbar.css';

function Navbar({ user, onLogout }) {
  const location = useLocation();

  const isActive = (path) => {
    return location.pathname === path ? 'active' : '';
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/dashboard" className="navbar-logo">
          PA Network
        </Link>
        <ul className="navbar-menu">
          <li className={isActive('/dashboard')}>
            <Link to="/dashboard">Feed</Link>
          </li>
          <li className={isActive('/network')}>
            <Link to="/network">Network</Link>
          </li>
          <li className={isActive('/profile')}>
            <Link to="/profile">Profile</Link>
          </li>
          <li className="user-info">
            <span className="user-badge">{user.userType}</span>
            <span>{user.firstName} {user.lastName}</span>
          </li>
          <li>
            <button onClick={onLogout} className="btn btn-secondary">
              Logout
            </button>
          </li>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;
