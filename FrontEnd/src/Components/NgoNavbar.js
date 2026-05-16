import React from "react";
import { NavLink } from "react-router-dom";
import "./NgoNavbar.css"; // ✅ Reuse same styling

function NgoNavbar() {
  return (
    <nav className="navbar">
      <div className="navbar-title">
        <NavLink to="/ngo-dashboard" className="navbar-brand">SeedFund</NavLink>
      </div>
      <div className="navbar-links">
        <NavLink
          to="/"
          className={({ isActive }) => (isActive ? "active" : undefined)}
        >
         Home
        </NavLink>
        <NavLink
          to="/my-campaigns"
          className={({ isActive }) => (isActive ? "active" : undefined)}
        >
          My Campaigns
        </NavLink>
        <NavLink
          to="/CampaignAnalytics"
          className={({ isActive }) => (isActive ? "active" : undefined)}
        >
          Analytics
        </NavLink>
        <NavLink
          to="/profile-ngo"
          className={({ isActive }) => (isActive ? "active" : undefined)}
        >
          Profile
        </NavLink>
      </div>
    </nav>
  );
}

export default NgoNavbar;
