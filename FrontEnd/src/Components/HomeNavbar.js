import React, { useState } from 'react';
import './HomeNavbar.css';
import { NavLink } from 'react-router-dom';

const HomeNavbar = () => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const toggleDropdown = () => {
    setIsDropdownOpen(!isDropdownOpen);
  };

  return (
    <nav className="navbar">
      <div className="navbar-logo">DonationPlatform</div>
      <ul className="navbar-links">
        <li><NavLink to="/about">About Us</NavLink></li>
        <li><NavLink to="/campaigns">Campaigns</NavLink></li>
        <li><NavLink to="/donations">Donations</NavLink></li>
        <li><NavLink to="/contact">Contact Us</NavLink></li>

        {/* Login Dropdown */}
        <li className="dropdown">
          <button 
            className="login-button" 
            onClick={toggleDropdown}
          >
            Login ▾
          </button>
          {isDropdownOpen && (
            <ul className="dropdown-menu">
              <li><NavLink to="/login-donor" onClick={() => setIsDropdownOpen(false)}>Login as Donor</NavLink></li>
              <li><NavLink to="/login-ngo" onClick={() => setIsDropdownOpen(false)}>Login as NGO</NavLink></li>
            </ul>
          )}
        </li>
      </ul>
    </nav>
  );
};

export default HomeNavbar;