import React from 'react';
import { Link } from 'react-router-dom';
import './PublicNavbar.css';

const PublicNavbar = () => {
  return (
    <nav className="public-navbar">
      <div className="container flex justify-between items-center">
        <Link to="/" className="logo">
          <h2>Abot-Kamay</h2>
          <span className="text-sm">PWD Services</span>
        </Link>
        <div className="nav-links">
          <Link to="/track" className="btn btn-outline">Check Status</Link>
          <Link to="/login" className="btn btn-primary">Login</Link>
          <Link to="/register" className="btn btn-secondary">Register</Link>
        </div>
      </div>
    </nav>
  );
};

export default PublicNavbar;
